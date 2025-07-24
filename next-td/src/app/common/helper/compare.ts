
export function compare<T>(v1: T, v2: T): boolean {
    
    if (isObject(v1) && isObject(v2)) return compareObject(v1,v2);
    return comparePrimitive(v1,v2);
}

function comparePrimitive<T>(v1: T, v2: T): boolean {
   return v1 === v2; 
}

function compareObject<T extends Object>(v1: T, v2: T): boolean {
    const keys1 = Object.keys(v1);
    const keys2 = Object.keys(v2);
    if (keys1 === null || keys2 === null || keys1.length !== keys2.length) return false;

    for (let index: number = 0; index < keys1.length; index++) {
        if (keys1[index] !== keys2[index]) return false;
    }

   return true; 
}

function isPrimitive<T>(value: T): boolean {
    if (value === null) return true;
    const valueType = typeof value;
    
    return valueType !== "function" && valueType !=="object";
}

function isObject(value: any): value is Object {
    return typeof value === "object";
}
