import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function App() {
  const [base, setBase] = useState('');
  const [exponente, setExponente] = useState('');
  const [resultado, setResultado] = useState('');

  const calcular = () => {
    let a = parseInt(base);
    let b = parseInt(exponente);
    setResultado("POTENCIA = " + Math.pow(a, b));
  };

  return (
    <View style={{ marginTop: 100, padding: 20 }}>
      <Text style={{ fontWeight: 'bold' }}>Ejercicio 7</Text>
      <TextInput placeholder="Base A" style={{ borderWidth: 1, marginTop: 10 }} keyboardType="numeric" onChangeText={setBase} />
      <TextInput placeholder="Exponente B" style={{ borderWidth: 1, marginTop: 10 }} keyboardType="numeric" onChangeText={setExponente} />
      <Button title="Calcular" onPress={calcular} />
      <Text style={{ marginTop: 20 }}>{resultado}</Text>
    </View>
  );
}