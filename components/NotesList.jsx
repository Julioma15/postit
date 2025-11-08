import React from 'react'
import { FlatList, View, Text, StyleSheet } from 'react-native'

export default function NotesList({ notes }) {
  return (
    <FlatList
      data={notes}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <View style={styles.item}>
          {/* Mostramos solo el texto de la nota */}
          <Text style={styles.text}>{item.text}</Text>
        </View>
      )}
      contentContainerStyle={{ padding: 16 }}
    />
  )
}

const styles = StyleSheet.create({
  item: { backgroundColor: '#fff', padding:12, marginBottom:8, borderRadius:6, elevation:1 },
  text: { fontSize:16, color:'#111' }
})