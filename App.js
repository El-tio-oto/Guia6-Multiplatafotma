import { useState } from "react";
import { Button, Image, Modal, ScrollView, StyleSheet, Text, TouchableHighlight, View } from "react-native";

const App = () => {
  const [modalVisiblePlaya, setModalVisiblePlaya] = useState(false);

  return (
    <ScrollView>
      {/* COMPONENTE MODAL */}
      <Modal
        transparent={true}
        animationType="slide"
        visible={modalVisiblePlaya}
        onRequestClose={() => { setModalVisiblePlaya(!modalVisiblePlaya); }}
      >
        <View style={styles.vistaModal}>
          <View style={styles.modal}>
            <Text style={styles.subtitulo}>Ir a la playa</Text>
            <Text>El Salvador es conocido por sus hermosas playas a nivel Centroamérica.</Text>
            <Button
              title="Cerrar"
              onPress={() => { setModalVisiblePlaya(!modalVisiblePlaya); }}
            />
          </View>
        </View>
      </Modal>

      {/* BANNER PRINCIPAL */}
      <View style={{ flexDirection: "row" }}>
        <Image style={styles.banner} source={require("./src/img/bg.jpg")} />
      </View>

      <View style={styles.contenedor}>
        {/* SECCIÓN 1: ACTIVIDADES (CON MODAL) */}
        <Text style={styles.titulo}>Qué hacer en El Salvador</Text>
        <ScrollView horizontal>
          <View>
            <TouchableHighlight onPress={() => { setModalVisiblePlaya(!modalVisiblePlaya); }}>
              <Image style={styles.ciudad} source={require("./src/img/actividad1.jpg")} />
            </TouchableHighlight>
          </View>
          <View><Image style={styles.ciudad} source={require("./src/img/actividad2.jpg")} /></View>
          <View><Image style={styles.ciudad} source={require("./src/img/actividad3.jpg")} /></View>
          <View><Image style={styles.ciudad} source={require("./src/img/actividad4.jpg")} /></View>
          <View><Image style={styles.ciudad} source={require("./src/img/actividad5.jpg")} /></View>
        </ScrollView>

        {/* SECCIÓN 2: PLATILLOS */}
        <Text style={styles.titulo}>Platillos Salvadoreños</Text>
        <View>
          <View><Image style={styles.mejores} source={require("./src/img/mejores1.jpg")} /></View>
          <View><Image style={styles.mejores} source={require("./src/img/mejores2.jpg")} /></View>
          <View><Image style={styles.mejores} source={require("./src/img/mejores3.jpg")} /></View>
        </View>

        {/* SECCIÓN 3: RUTAS */}
        <Text style={styles.titulo}>Rutas Turísticas</Text>
        <View style={styles.listado}>
          <View style={styles.listaItem}><Image style={styles.mejores} source={require("./src/img/ruta1.jpg")} /></View>
          <View style={styles.listaItem}><Image style={styles.mejores} source={require("./src/img/ruta2.jpg")} /></View>
          <View style={styles.listaItem}><Image style={styles.mejores} source={require("./src/img/ruta3.jpg")} /></View>
          <View style={styles.listaItem}><Image style={styles.mejores} source={require("./src/img/ruta4.jpg")} /></View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  banner: { height: 250, flex: 1 },
  titulo: { fontWeight: "bold", fontSize: 24, marginVertical: 10 },
  contenedor: { marginHorizontal: 10 },
  ciudad: { width: 250, height: 300, marginRight: 10 },
  mejores: { width: "100%", height: 200, marginVertical: 10 },
  listado: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  listaItem: { flexBasis: "49%" },
  
  // ESTILOS DEL MODAL (Paso 6.c)
  vistaModal: {
    backgroundColor: "#000000aa", // Fondo oscuro semitransparente
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  modal: {
    backgroundColor: "#fff", // Ventana blanca
    margin: 50,
    padding: 40,
    borderRadius: 10, // Bordes redondeados
    flex: 1,
  },
  subtitulo: {
    fontWeight: "bold",
    fontSize: 14,
    justifyContent: "center",
  }
});

export default App;