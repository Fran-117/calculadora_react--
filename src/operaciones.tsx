let Frac1=null
let Frac2=null
let res=null

function Sumar(a: number, b: number, c: number, d: number): number {
    Frac1=a/b
    Frac2=c/d
    res=Frac1+Frac2
    return res
}

function Restar(a: number, b: number, c: number, d: number): number {
    Frac1=a/b
    Frac2=c/d
    res=Frac1-Frac2
    return res
}

function Multiplicar(a: number, b: number, c: number, d: number): number {
    Frac1=a/b
    Frac2=c/d
    res=Frac1*Frac2
    return res
}

function Dividir(a: number, b: number, c: number, d: number): number {
    Frac1=a/b
    Frac2=c/d
    res=Frac1/Frac2
    return res
}

export {Sumar, Restar, Multiplicar, Dividir}