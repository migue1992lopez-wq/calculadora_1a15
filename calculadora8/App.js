import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function App() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [c, setC] = useState('');
  const [resultado, setResultado] = useState('');

  const calcular = () => {
    let max = Math.max(parseFloat(a), parseFloat(b), parseFloat(c));
    setResultado("MÁXIMO = " + max);
  };

  return (
    <View style={{ marginTop: 100, padding: 20 }}>
      <Text style={{ fontWeight: 'bold' }}>Ejercicio 8</Text>
      <TextInput placeholder="A" style={{ borderWidth: 1, marginTop: 5 }} onChangeText={setA} />
      <TextInput placeholder="B" style={{ borderWidth: 1, marginTop: 5 }} onChangeText={setB} />
      <TextInput placeholder="C" style={{ borderWidth: 1, marginTop: 5 }} onChangeText={setC} />
      <Button title="Calcular Máximo" onPress={calcular} />
      <Text style={{ marginTop: 20 }}>{resultado}</Text>
    </View>
  );
}