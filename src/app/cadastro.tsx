import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function Cadastro() {
  const router = useRouter();

  const [nome, setNome] = useState('');
  const [cargo, setCargo] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [anos, setAnos] = useState('');
  const [tecnologia, setTecnologia] = useState('');
  const [cor, setCor] = useState('Azul'); 

  const [erro, setErro] = useState('');

  const handleGerarCartao = () => {
    if (nome.length < 3) {
      setErro('Nome deve ter pelo menos 3 caracteres');
      return;
    }
    if (!cargo || !anos || !tecnologia) {
      setErro('Preencha todos os campos obrigatórios');
      return;
    }
    if (Number(anos) <= 0) {
      setErro('Anos de experiência deve ser maior que 0');
      return;
    }

    setErro('');

    router.push({
      pathname: '/preview',
      params: { nome, cargo, empresa, anos, tecnologia, cor }
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Cadastro</Text>
      
      {erro ? <Text style={styles.errorText}>{erro}</Text> : null}

      <Text style={styles.label}>Nome Completo *</Text>
      <TextInput style={styles.input} value={nome} onChangeText={setNome} placeholder="Ex: João Silva" />

      <Text style={styles.label}>Cargo *</Text>
      <TextInput style={styles.input} value={cargo} onChangeText={setCargo} placeholder="Ex: Desenvolvedor Mobile" />

      <Text style={styles.label}>Empresa (Opcional)</Text>
      <TextInput style={styles.input} value={empresa} onChangeText={setEmpresa} placeholder="Ex: Tech Solutions" />

      <Text style={styles.label}>Anos de experiência *</Text>
      <TextInput 
        style={styles.input} 
        value={anos} 
        onChangeText={setAnos} 
        keyboardType="numeric"
        placeholder="Ex: 4" 
      />

      <Text style={styles.label}>Tecnologia favorita *</Text>
      <TextInput style={styles.input} value={tecnologia} onChangeText={setTecnologia} placeholder="Ex: React Native" />

      <Text style={styles.label}>Cor do cartão</Text>
      <View style={styles.row}>
        {['Azul', 'Verde', 'Roxo'].map((item) => (
          <TouchableOpacity 
            key={item} 
            style={[styles.corBtn, cor === item && styles.corBtnSelected]} 
            onPress={() => setCor(item)}
          >
            <Text>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleGerarCartao}>
        <Text style={styles.buttonText}>Gerar Cartão</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingTop: 60 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  label: { fontSize: 16, fontWeight: '600', marginTop: 10 },
  input: { borderBottomWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 10 },
  errorText: { color: 'red', marginBottom: 10 },
  row: { flexDirection: 'row', gap: 10, marginVertical: 15 },
  corBtn: { padding: 10, borderWidth: 1, borderRadius: 5, borderColor: '#ccc' },
  corBtnSelected: { backgroundColor: '#ddd', borderColor: '#4B39EF' },
  button: { backgroundColor: '#4B39EF', padding: 15, borderRadius: 8, marginTop: 20, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' }
});