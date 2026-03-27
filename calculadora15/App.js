import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function App() {
  const [numero, setNumero] = useState('');
  const [resultado, setResultado] = useState('');

  const calcular = () => {
    let n = parseInt(numero);
    let suma = 0;
    for (let i = 1; i <= n; i += 2) {
      suma += i;
    }
    setResultado("SUMA IMPARES = " + suma);
  };

  return (
    <View style={{ marginTop: 100, padding: 20 }}>
      <Text style={{ fontWeight: 'bold' }}>Ejercicio 15</Text>
      <TextInput style={{ borderWidth: 1, marginTop: 10 }} keyboardType="numeric" onChangeText={setNumero} />
      <Button title="Calcular" onPress={calcular} />
      <Text style={{ marginTop: 20 }}>{resultado}</Text>
    </View>
  );
}