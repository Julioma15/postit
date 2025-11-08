import { 
    StyleSheet, 
    Text, 
    View,
    TouchableOpacity,
    Modal,
    TextInput,
    Button,

} from 'react-native'
import React from 'react'

export default function AddNoteModal({
    modalVisible,
    setModalVisible,
    newNoteContent,
    setNewNoteContent,
    addNewNote
}) {
  return (
    <Modal visible={modalVisible} animationType="slide" transparent>
      <View style={styles.centered}>
        <View style={styles.modalView}>
          {/* Solo campo para el contenido de la nota */}
          <TextInput
            placeholder="Escribe la nota..."
            value={newNoteContent}
            onChangeText={setNewNoteContent}
            multiline
            style={styles.input}
          />
          <Button title="Agregar" onPress={addNewNote} />
          <Button title="Cancelar" onPress={() => setModalVisible(false)} color="#888" />
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  centered: { flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'rgba(0,0,0,0.4)' },
  modalView: { width:'90%', padding:20, backgroundColor:'#fff', borderRadius:8 },
  input: { minHeight:80, borderColor:'#ddd', borderWidth:1, padding:10, marginBottom:12, borderRadius:4 }
})