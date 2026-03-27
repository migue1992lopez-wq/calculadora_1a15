import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function App() {

  const [numero, setNumero] = useState('');
  const [resultado, setResultado] = useState('');

  const calcular = () => {

    let n = parseInt(numero);
    let contador = 0;

    for (let i = 1; i <= n; i++) {

      if (i % 2 !== 0) {
        contador++;
      }

    }

    setResultado("Cantidad de impares: " + contador);
  };

  return (
    <View style={{ marginTop: 100, padding: 20 }}>

      <Text>Ejercicio 5</Text>
      <Text>Ingrese un número</Text>

      <TextInput
        style={{ borderWidth: 1, marginTop: 10 }}
        keyboardType="numeric"
        onChangeText={setNumero}
      />

      <Button title="Calcular" onPress={calcular} />

      <Text style={{ marginTop: 20 }}>{resultado}</Text>

    </View>
  );
}