import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function App() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [c, setC] = useState('');
  const [resultado, setResultado] = useState('');

  const calcular = () => {
    let min = Math.min(parseFloat(a), parseFloat(b), parseFloat(c));
    setResultado("MÍNIMO = " + min);
  };

  return (
    <View style={{ marginTop: 100, padding: 20 }}>
      <Text style={{ fontWeight: 'bold' }}>Ejercicio 9</Text>
      <TextInput placeholder="A" style={{ borderWidth: 1, marginTop: 5 }} onChangeText={setA} />
      <TextInput placeholder="B" style={{ borderWidth: 1, marginTop: 5 }} onChangeText={setB} />
      <TextInput placeholder="C" style={{ borderWidth: 1, marginTop: 5 }} onChangeText={setC} />
      <Button title="Calcular Mínimo" onPress={calcular} />
      <Text style={{ marginTop: 20 }}>{resultado}</Text>
    </View>
  );
}