// Use #[neon::export] to export Rust functions as JavaScript functions.
// See more at: https://docs.rs/neon/latest/neon/attr.export.html

use neon::prelude::*;

fn compute(mut cx: FunctionContext) -> JsResult<JsNumber> {
    let handle = cx.argument::<JsNumber>(0).unwrap();
    let n = handle.value(&mut cx) as i32;
    let mut total:i32 = 0;
    for _i in 0..n {
        total+=1
    }
    Ok(cx.number(total as f64))
}

fn get_num_cpus(mut cx: FunctionContext) -> JsResult<JsNumber> {
    Ok(cx.number(num_cpus::get() as f64))
}

// Use #[neon::main] to add additional behavior at module loading time.
// See more at: https://docs.rs/neon/latest/neon/attr.main.html

#[neon::main]
fn main(mut cx: ModuleContext) -> NeonResult<()> { 
    cx.export_function("compute", compute)?;
    cx.export_function("getcpus", get_num_cpus)?;
    Ok(())
}

