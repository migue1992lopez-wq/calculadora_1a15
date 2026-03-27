const Ejercicio1 = () => {
  const [res, setRes] = useState("");
  const calcular = () => {
    let n = parseInt(prompt("Ingrese un número positivo:"));
    let suma = 0;
    for (let i = 1; i <= n; i++) suma += i;
    setRes(suma);
  };
  return <button onClick={calcular}>N1: Sumar hasta N (Resultado: {res})</button>;
};