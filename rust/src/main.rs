use opencode_san_core::{
    get_default_paths, CandidatesInput, SearchSessionsInput, SessionPromptsInput,
    SessionPromptsOutput, SessionSearchIndex,
};
use serde::Deserialize;
use std::env;
use std::io::{self, BufRead, Read, Write};
use std::process;

#[derive(Deserialize)]
struct WorkerReq {
    cmd: String,
    #[serde(default)]
    force: bool,
    input: Option<serde_json::Value>,
}

fn handle_worker_req(index: &mut SessionSearchIndex, req: WorkerReq) -> Result<serde_json::Value, String> {
    match req.cmd.as_str() {
        "sync" => {
            let out = index.sync(req.force).map_err(|e| format!("sync error: {e}"))?;
            serde_json::to_value(out).map_err(|e| e.to_string())
        }
        "search" => {
            let input: SearchSessionsInput = match req.input {
                Some(v) => serde_json::from_value(v).map_err(|e| format!("invalid search JSON: {e}"))?,
                None => SearchSessionsInput::default(),
            };
            let out = index.search(&input).map_err(|e| format!("search error: {e}"))?;
            serde_json::to_value(out).map_err(|e| e.to_string())
        }
        "prompts" => {
            let input: SessionPromptsInput = match req.input {
                Some(v) => serde_json::from_value(v).map_err(|e| format!("invalid prompts JSON: {e}"))?,
                None => return Err("missing prompts input".to_string()),
            };
            let prompts = index
                .get_session_prompts(&input.session_id)
                .map_err(|e| format!("prompts error: {e}"))?;
            serde_json::to_value(SessionPromptsOutput {
                session_id: input.session_id,
                prompts,
            })
            .map_err(|e| e.to_string())
        }
        "candidates" => {
            let input: CandidatesInput = match req.input {
                Some(v) => serde_json::from_value(v).map_err(|e| format!("invalid candidates JSON: {e}"))?,
                None => CandidatesInput::default(),
            };
            let list = index
                .candidates(&input)
                .map_err(|e| format!("candidates error: {e}"))?;
            serde_json::to_value(list).map_err(|e| e.to_string())
        }
        other => Err(format!("Unknown worker command: {other}")),
    }
}

fn run_worker(index: &mut SessionSearchIndex) {
    let stdin = io::stdin();
    let stdout = io::stdout();
    let mut out = io::BufWriter::new(stdout.lock());
    for line_res in stdin.lock().lines() {
        let Ok(line) = line_res else { break };
        let trimmed = line.trim();
        if trimmed.is_empty() {
            continue;
        }
        let resp = match serde_json::from_str::<WorkerReq>(trimmed) {
            Ok(req) => match handle_worker_req(index, req) {
                Ok(data) => serde_json::json!({ "ok": true, "data": data }),
                Err(err) => serde_json::json!({ "ok": false, "error": err }),
            },
            Err(e) => serde_json::json!({ "ok": false, "error": format!("invalid worker request: {e}") }),
        };
        if writeln!(out, "{resp}").is_err() || out.flush().is_err() {
            break;
        }
    }
}

fn main() {
    let args: Vec<String> = env::args().skip(1).collect();
    if args.is_empty() {
        eprintln!("Usage: opencode-san-core <sync [--force] | search | prompts>");
        process::exit(2);
    }

    let paths = get_default_paths();
    let mut index = match SessionSearchIndex::open(paths) {
        Ok(idx) => idx,
        Err(e) => {
            eprintln!("Failed to open cache index: {e}");
            process::exit(1);
        }
    };

    match args[0].as_str() {
        "worker" => {
            run_worker(&mut index);
        }
        "sync" => {
            let force = args.iter().any(|a| a == "--force");
            match index.sync(force) {
                Ok(out) => println!("{}", serde_json::to_string(&out).unwrap()),
                Err(e) => {
                    eprintln!("sync error: {e}");
                    process::exit(1);
                }
            }
        }
        "search" => {
            let mut raw = String::new();
            if let Err(e) = io::stdin().read_to_string(&mut raw) {
                eprintln!("stdin read error: {e}");
                process::exit(1);
            }
            let input: SearchSessionsInput = if raw.trim().is_empty() {
                SearchSessionsInput::default()
            } else {
                match serde_json::from_str(&raw) {
                    Ok(v) => v,
                    Err(e) => {
                        eprintln!("invalid search JSON: {e}");
                        process::exit(1);
                    }
                }
            };
            match index.search(&input) {
                Ok(out) => println!("{}", serde_json::to_string(&out).unwrap()),
                Err(e) => {
                    eprintln!("search error: {e}");
                    process::exit(1);
                }
            }
        }
        "prompts" => {
            let mut raw = String::new();
            if let Err(e) = io::stdin().read_to_string(&mut raw) {
                eprintln!("stdin read error: {e}");
                process::exit(1);
            }
            let input: SessionPromptsInput = match serde_json::from_str(&raw) {
                Ok(v) => v,
                Err(e) => {
                    eprintln!("invalid prompts JSON: {e}");
                    process::exit(1);
                }
            };
            match index.get_session_prompts(&input.session_id) {
                Ok(prompts) => {
                    let out = SessionPromptsOutput {
                        session_id: input.session_id,
                        prompts,
                    };
                    println!("{}", serde_json::to_string(&out).unwrap());
                }
                Err(e) => {
                    eprintln!("prompts error: {e}");
                    process::exit(1);
                }
            }
        }
        "candidates" => {
            let mut raw = String::new();
            if let Err(e) = io::stdin().read_to_string(&mut raw) {
                eprintln!("stdin read error: {e}");
                process::exit(1);
            }
            let input: CandidatesInput = if raw.trim().is_empty() {
                CandidatesInput::default()
            } else {
                match serde_json::from_str(&raw) {
                    Ok(v) => v,
                    Err(e) => {
                        eprintln!("invalid candidates JSON: {e}");
                        process::exit(1);
                    }
                }
            };
            match index.candidates(&input) {
                Ok(list) => println!("{}", serde_json::to_string(&list).unwrap()),
                Err(e) => {
                    eprintln!("candidates error: {e}");
                    process::exit(1);
                }
            }
        }
        other => {
            eprintln!("Unknown subcommand: {other}");
            process::exit(2);
        }
    }
}
