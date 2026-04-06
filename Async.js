try {
    console.log("Hello")
} catch (err) {
    console.log(err)
} finally {
    console.log("Done")
}

async function test() {
    try {
        console.log("Before setTimeout")
        setTimeout(() => {
            throw new Error("Timer error");
        }, 1000);

    } catch (err) {
        console.log("Caught error", err);
    }
}

await test();