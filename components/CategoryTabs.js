import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function CategoryTabs({ categories, selectedId, onSelect }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {categories.map((item) => {
        const active = item.id === selectedId;
        return (
          <TouchableOpacity
            key={item.id}
            style={[styles.tab, active && styles.activeTab]}
            onPress={() => onSelect(item.id)}
          >
            <Text style={[styles.text, active && styles.activeText]}>{item.name}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 12,
  },
  tab: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#ececec',
    marginRight: 10,
  },
  activeTab: {
    backgroundColor: '#7ac943',
  },
  text: {
    fontSize: 14,
    color: '#333333',
    fontWeight: '600',
  },
  activeText: {
    color: '#ffffff',
  },
});
