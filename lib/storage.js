const UNITS = {
    KB: 1024,
    MB: 1024 ** 2,
    GB: 1024 ** 3,
    TB: 1024 ** 4
};


export function convertToBytes(value, unit){

    return value * UNITS[unit];
}