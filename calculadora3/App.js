import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function App() {
  const [numero, setNumero] = useState("");
  const [resultado, setResultado] = useState("");
  const [error, setError] = useState("");

  const calcularPares = () => {
    const n = parseInt(numero);

    // Validación manual sin usar Alert (que a veces falla en emuladores)
    if (isNaN(n) || n <= 10) {
      setError("¡Error! Debe ser un número mayor a 10");
      setResultado("");
      return;
    }

    setError(""); // Limpiamos errores
    let contador = 0;
    
    // Contamos los pares desde 0 hasta n
    for (let i = 0; i <= n; i++) {
      if (i % 2 === 0) {
        contador++;
      }
    }

    setResultado(`Resultado: Hay ${contador} números pares.`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Contador de Pares</Text>
      
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Ingresa un número > 10"
        value={numero}
        onChangeText={(text) => setNumero(text)}
      />

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <TouchableOpacity style={styles.boton} onPress={calcularPares}>
        <Text style={styles.textoBoton}>CALCULAR</Text>
      </TouchableOpacity>

      {resultado ? (
        <Text style={styles.resultado}>{resultado}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    width: "100%",
    height: 50,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 18,
    marginBottom: 10,
  },
  boton: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 8,
    width: "100%",
    alignItems: "center",
    marginTop: 10,
  },
  textoBoton: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  errorText: {
    color: "red",
    marginBottom: 10,
  },
  resultado: {
    marginTop: 30,
    fontSize: 20,
    fontWeight: "bold",
    color: "#2ecc71",
  },
});