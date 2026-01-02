import bcrypt from "bcrypt";

export const hashValue = async function(value: string, saltRounds?: number){
    return bcrypt.hash(value, saltRounds || 10)
}

export const compareValue = async function(value: string, hashedValue: string){
    return bcrypt.compare(value, hashedValue).catch(() => false)
}