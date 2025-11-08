//rnfes
//npx expo start -c
import { StyleSheet, Text, View, StatusBar, TouchableOpacity} from 'react-native'
import React, { useState } from 'react'
import NotesList from '../../components/NotesList'
import AddNoteModal from '../../components/AddNoteModal'

const NoteScreen = () => {
  const [notes, setNotes] = useState([
    {id: 1, text: "- Examen de dinamica"},
  ])

  const [modalVisible, setModalVisible] = useState(false)
  // eliminado state para título; solo contenido
  const [newNoteContent, setNewNoteContent] = useState('')

  const addNewNote = () => {
    // Validación: campo de contenido debe tener texto
    if (newNoteContent.trim() === '') return
    setNotes((prevNotes) => [
      ...prevNotes,
      {
        id: Date.now().toString(),
        text: newNoteContent
      }
    ])
    setNewNoteContent('')
    setModalVisible(false)
  }

  return (
    <View style={styles.container}>
      {/* NotesList muestra solo el contenido ahora */}
      <NotesList notes={notes} />
      <TouchableOpacity style={styles.addbtn} onPress={() => setModalVisible(true)}>
        <Text style={styles.addbtnText}>Agregar</Text>
      </TouchableOpacity>
      {/* Aqui esta el modal (solo contenido) */}
      <AddNoteModal
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        newNoteContent={newNoteContent}
        setNewNoteContent={setNewNoteContent}
        addNewNote={addNewNote}
      />
    </View>
  )
}

export default NoteScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: StatusBar.currentHeight || 0,
  },
  addbtn :{
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#10B981',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center'
  },
  addbtnText:{
    color: '#ffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});