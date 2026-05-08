import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function Preview() {
  const router = useRouter();
  
  const params = useLocalSearchParams<{ 
    nome: string; cargo: string; empresa: string; 
    anos: string; tecnologia: string; cor: string 
  }>();

  const getCardColor = () => {
    switch (params.cor) {
      case 'Verde': return '#2ECC71';
      case 'Roxo': return '#9B59B6';
      default: return '#3498DB'; 
    }
  };

  const anosNum = Number(params.anos);
  let nivel = 'Júnior';
  let badgeColor = '#95A5A6'; 

  if (anosNum >= 6) {
    nivel = 'Sênior';
    badgeColor = '#F1C40F';
  } else if (anosNum >= 3) {
    nivel = 'Pleno';
    badgeColor = '#3498DB'; 
  }

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Seu Cartão</Text>

      <View style={[styles.card, { backgroundColor: getCardColor() }]}>
        <View style={styles.avatar}>
          <Text style={styles.avatarLetter}>{params.nome?.[0]?.toUpperCase()}</Text>
        </View>

        <Text style={styles.nome}>{params.nome}</Text>
        <Text style={styles.cargo}>{params.cargo}</Text>
        {params.empresa ? <Text style={styles.empresa}>{params.empresa}</Text> : null}

        <View style={styles.divider} />

        <Text style={styles.label}>Especialista em</Text>
        <Text style={styles.tech}>{params.tecnologia}</Text>

        <View style={[styles.badge, { backgroundColor: badgeColor }]}>
          <Text style={styles.badgeText}>{nivel}</Text>
        </View>
        
        <Text style={styles.xpText}>{params.anos} anos de experiência</Text>
      </View>

      <TouchableOpacity style={styles.editBtn} onPress={() => router.back()}>
        <Text style={styles.editBtnText}>Editar dados</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.finishBtn} onPress={() => router.replace('/sucesso')}>
        <Text style={styles.finishBtnText}>Finalizar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#F8F9FA' },
  headerTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  card: { padding: 30, borderRadius: 20, alignItems: 'center', elevation: 10, shadowColor: '#000' },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.3)', justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  avatarLetter: { fontSize: 40, color: '#fff', fontWeight: 'bold' },
  nome: { fontSize: 26, fontWeight: 'bold', color: '#fff' },
  cargo: { fontSize: 18, color: '#fff', opacity: 0.9 },
  empresa: { fontSize: 16, color: '#fff', opacity: 0.8, marginBottom: 10 },
  divider: { width: '100%', height: 1, backgroundColor: 'rgba(255,255,255,0.2)', marginVertical: 15 },
  label: { color: '#fff', fontSize: 12, textTransform: 'uppercase' },
  tech: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 15 },
  badge: { paddingHorizontal: 20, paddingVertical: 5, borderRadius: 15, marginBottom: 5 },
  badgeText: { color: '#fff', fontWeight: 'bold' },
  xpText: { color: '#fff', fontSize: 12, opacity: 0.8 },
  editBtn: { marginTop: 30, padding: 15, borderRadius: 10, borderWidth: 1, borderColor: '#4B39EF', alignItems: 'center' },
  editBtnText: { color: '#4B39EF', fontWeight: 'bold' },
  finishBtn: { marginTop: 15, padding: 15, borderRadius: 10, backgroundColor: '#4B39EF', alignItems: 'center' },
  finishBtnText: { color: '#fff', fontWeight: 'bold' }
});