use opencode_san_core::{
    get_default_paths, CandidatesInput, SearchSessionsInput, SessionPromptsInput,
    SessionPromptsOutput, SessionSearchIndex,
};
use std::env;
use std::io::{self, Read};
use std::process;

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
