import React, { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView } from 'react-native';

export default function App() {
  const [numero, setNumero] = useState('');
  const [resultado, setResultado] = useState('');

  const calcular = () => {
    let n = parseInt(numero);
    let res = "";
    for (let i = 1; i <= 10; i++) {
      res += `${n} * ${i} = ${n * i}\n`;
    }
    setResultado(res);
  };

  return (
    <ScrollView style={{ marginTop: 100, padding: 20 }}>
      <Text style={{ fontWeight: 'bold' }}>Ejercicio 13: Tabla</Text>
      <TextInput style={{ borderWidth: 1, marginTop: 10 }} keyboardType="numeric" onChangeText={setNumero} />
      <Button title="Ver Tabla" onPress={calcular} />
      <Text style={{ marginTop: 20 }}>{resultado}</Text>
    </ScrollView>
  );
}