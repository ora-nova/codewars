function dirReduc(arr) {
    let result = [];

    let opposite = {
        NORTH: "SOUTH",
        SOUTH: "NORTH",
        EAST: "WEST",
        WEST: "EAST"
    };

    for (let direction of arr) {
        let last = result[result.length - 1];

        if (opposite[last] === direction) {
            result.pop();
        } else {
            result.push(direction);
        }
    }

    return result;
}