import React, { useState, useRef, useEffect } from 'react';
import { 
  StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList, 
  KeyboardAvoidingView, Platform, SafeAreaView, ImageBackground, Alert 
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage'; 
import { datosChat } from './cerebro'; 

// --- UTILIDADES ---
const normalizar = (texto) => texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s+]/gi, "");

const CajaDeCodigo = ({ titulo, codigo, explicacion }) => (
  <View style={styles.bloqueCodigo}>
    {titulo && <View style={styles.pestanaCodigo}><Text style={styles.tituloCodigo}>{titulo}</Text></View>}
    <View style={styles.cajaNegra}><Text style={styles.textoCodigo}>{codigo}</Text></View>
    {explicacion && <View style={styles.notaPie}><Text style={styles.explicacionCodigo}>{explicacion}</Text></View>}
  </View>
);

// --- PANTALLA DE LOGIN ---
const LoginScreen = ({ alLogin, irARegistro }) => {
  const [matricula, setMatricula] = useState('');
  const [password, setPassword] = useState('');
  return (
    <ImageBackground source={require('../../assets/images/fondo-servidores.jpg')} style={styles.fullBackground} blurRadius={5}>
      <View style={styles.overlay}>
        <View style={styles.heroLayout}>
          <View style={styles.heroSide}>
            <Text style={styles.rocketIcon}>🚀</Text>
            <Text style={styles.heroTitulo}>IMPULSA TU CARRERA PROFESIONAL EN PROGRAMACIÓN</Text>
          </View>
          <View style={styles.glassBox}>
            <Text style={styles.authTitulo}>Acceso</Text>
            <TextInput style={styles.authInput} placeholder="Matrícula" placeholderTextColor="#64748b" onChangeText={setMatricula}/>
            <TextInput style={styles.authInput} placeholder="Contraseña" secureTextEntry placeholderTextColor="#64748b" onChangeText={setPassword}/>
            <TouchableOpacity style={styles.btnFucsia} onPress={() => alLogin(matricula, password)}>
              <Text style={styles.btnFucsiaTexto}>¡SÍ, QUIERO ENTRAR!</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={irARegistro} style={{marginTop: 25}}>
              <Text style={styles.linkTexto}>¿No tienes cuenta? Regístrate aquí</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
};

// --- COMPONENTE PRINCIPAL ---
export default function MainApp() {
  const [vista, setVista] = useState('login'); 
  const [usuario, setUsuario] = useState(null); 
  const [baseUsuarios, setBaseUsuarios] = useState([]); 
  const [mensaje, setMensaje] = useState('');
  const [chat, setChat] = useState([]);
  const flatListRef = useRef(null);

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const jsonValue = await AsyncStorage.getItem('db_escuela_v1');
        if (jsonValue != null) setBaseUsuarios(JSON.parse(jsonValue));
      } catch (e) {}
    };
    cargarDatos();
  }, []);

  const manejarLogin = (mat, pass) => {
    const userEncontrado = baseUsuarios.find(u => u.matricula === mat && u.password === pass);
    if (userEncontrado) {
      setUsuario(userEncontrado);
      setChat([{ id: 0, texto: `¡Hola ${userEncontrado.nombre}! 👋\nSelecciona un lenguaje para comenzar.`, esMio: false }]);
      setVista('chat');
    } else { Alert.alert("Error", "Datos incorrectos."); }
  };

  const enviarMensaje = () => {
    if (!mensaje.trim()) return;
    const nuevoMsg = { id: Date.now(), texto: mensaje, esMio: true };
    setChat(prev => [...prev, nuevoMsg]);
    setMensaje('');

    setTimeout(() => {
      const textoNorm = normalizar(nuevoMsg.texto);
      let mejorMatch = datosChat.find(tema => tema.palabrasClave.some(p => textoNorm.includes(normalizar(p))));
      let msgFinal = { id: Date.now() + 1, esMio: false };
      if (mejorMatch) {
        msgFinal.texto = mejorMatch.definicion;
        msgFinal.codigos = mejorMatch.codigos;
      } else {
        msgFinal.texto = "No encontré ese tema. Intenta con 'Java' o 'Python'.";
      }
      setChat(prev => [...prev, msgFinal]);
    }, 800);
  };

  const renderItem = ({ item }) => {
    if (item.esMio) return <View style={[styles.burbuja, styles.mio]}><Text style={styles.textoMio}>{item.texto}</Text></View>;
    return (
      <View style={[styles.burbuja, styles.bot]}>
        <Text style={styles.textoBot}>{item.texto}</Text>
        {item.codigos?.map((c, i) => <CajaDeCodigo key={i} titulo={c.titulo} codigo={c.cuerpo} explicacion={c.explicacion} />)}
      </View>
    );
  };

  if (vista === 'login') return <LoginScreen alLogin={manejarLogin} irARegistro={() => Alert.alert("Aviso", "Registro en desarrollo")} />;

  return (
    <ImageBackground source={require('../../assets/images/fondo-servidores.jpg')} style={styles.fullBackground} blurRadius={15}>
      <SafeAreaView style={styles.chatOverlay}>
        
        {/* BARRA SUPERIOR ACLARADA */}
        <View style={styles.headerClaro}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <View style={styles.badgeIcono}><Text style={{fontSize: 20}}>🎓</Text></View>
            <View>
                <Text style={styles.tituloApp}>APOYO EDUCATIVO</Text>
                <Text style={styles.subtituloApp}>PROGRAMACIÓN</Text>
            </View>
          </View>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <View style={{alignItems: 'flex-end', marginRight: 10}}>
              <Text style={styles.textoRol}>{usuario?.rol?.toUpperCase() || 'ALUMNO'}</Text>
              <Text style={styles.textoNombreChat}>{usuario?.nombre} {usuario?.apellido}</Text>
            </View>
            <TouchableOpacity onPress={() => setVista('login')} style={styles.btnLogout}><Text style={{color: '#fff', fontWeight:'bold'}}>Salir</Text></TouchableOpacity>
          </View>
        </View>

        <FlatList 
          ref={flatListRef} 
          data={chat} 
          renderItem={renderItem} 
          keyExtractor={i => i.id.toString()} 
          contentContainerStyle={{padding: 15}} 
          onContentSizeChange={() => flatListRef.current?.scrollToEnd()} 
        />

        {/* BARRA DE TEXTO SIN RECTÁNGULO NEGRO */}
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.inputContainerClaro}>
          <View style={styles.inputGeminiWrapperClaro}>
            <TextInput 
                style={styles.inputGemini} 
                value={mensaje} 
                onChangeText={setMensaje} 
                placeholder="Escribe aquí tu duda..." 
                placeholderTextColor="#64748b"
                // ELIMINA EL BORDE NEGRO EN WEB
                outlineStyle="none"
            />
            <TouchableOpacity style={styles.btnEnviarChat} onPress={enviarMensaje}>
                <Text style={{fontSize: 22, color: '#e91e63'}}>➤</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  fullBackground: { flex: 1, width: '100%', height: '100%' },
  overlay: { flex: 1, backgroundColor: 'rgba(8, 28, 52, 0.75)', justifyContent: 'center' }, 
  chatOverlay: { flex: 1, backgroundColor: 'rgba(8, 28, 52, 0.65)' },
  
  headerClaro: { 
    padding: 15, 
    backgroundColor: 'rgba(255, 255, 255, 0.25)', // Más claro para que no se pierda
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingTop: 50,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.3)'
  },
  tituloApp: { color: '#fff', fontWeight: '900', fontSize: 14 },
  subtituloApp: { color: '#38bdf8', fontSize: 10, fontWeight: 'bold' },
  badgeIcono: { backgroundColor: 'rgba(0, 0, 0, 0.3)', padding: 8, borderRadius: 10, marginRight: 10 },
  textoRol: { color: '#38bdf8', fontSize: 10, fontWeight: 'bold' },
  textoNombreChat: { color: '#fff', fontSize: 13, fontWeight: 'bold' },
  btnLogout: { backgroundColor: '#e91e63', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 8 },

  inputContainerClaro: { 
    padding: 15, 
    backgroundColor: 'rgba(0, 0, 0, 0.2)', 
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)'
  },
  inputGeminiWrapperClaro: { 
    flexDirection: 'row', 
    backgroundColor: 'rgba(255, 255, 255, 0.98)', 
    borderRadius: 30, 
    paddingHorizontal: 20, 
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#38bdf8',
    height: 50
  },
  inputGemini: { 
    flex: 1, 
    color: '#0f172a', 
    fontSize: 16,
    // Asegura que no haya bordes extraños
    ...Platform.select({
      web: { outlineStyle: 'none' }
    })
  },
  btnEnviarChat: { marginLeft: 10 },

  heroLayout: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 20 },
  heroSide: { flex: 1, maxWidth: 450, padding: 20 },
  rocketIcon: { fontSize: 50, marginBottom: 10 },
  heroTitulo: { fontSize: 28, fontWeight: '900', color: '#fff' },
  glassBox: { width: '100%', maxWidth: 400, padding: 30, backgroundColor: 'rgba(30, 41, 59, 0.9)', borderRadius: 15, borderWidth: 2, borderColor: '#38bdf8' },
  authTitulo: { fontSize: 32, fontWeight: 'bold', color: '#fff', marginBottom: 20, textAlign: 'center' },
  authInput: { backgroundColor: '#fff', borderRadius: 8, padding: 15, color: '#000', marginBottom: 15 },
  btnFucsia: { backgroundColor: '#e91e63', padding: 18, borderRadius: 8, alignItems: 'center' },
  btnFucsiaTexto: { color: '#fff', fontWeight: 'bold' },
  linkTexto: { color: '#38bdf8', textAlign: 'center' },

  burbuja: { padding: 15, borderRadius: 18, marginVertical: 8, maxWidth: '85%' },
  mio: { alignSelf: 'flex-end', backgroundColor: '#e91e63' },
  bot: { alignSelf: 'flex-start', backgroundColor: 'rgba(255, 255, 255, 0.2)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)' },
  textoMio: { color: '#fff', fontSize: 15 },
  textoBot: { color: '#fff', fontSize: 15 },

  bloqueCodigo: { marginTop: 10, borderRadius: 10, overflow: 'hidden', borderWidth: 1, borderColor: '#38bdf8' },
  pestanaCodigo: { backgroundColor: '#0f172a', padding: 8 },
  tituloCodigo: { color: '#38bdf8', fontSize: 10, fontWeight: 'bold' },
  cajaNegra: { backgroundColor: '#020617', padding: 12 },
  textoCodigo: { color: '#a5b4fc', fontFamily: 'monospace', fontSize: 13 },
  notaPie: { backgroundColor: 'rgba(255,255,255,0.1)', padding: 10, borderLeftWidth: 4, borderLeftColor: '#38bdf8' },
  explicacionCodigo: { color: '#fff', fontSize: 12 }
});