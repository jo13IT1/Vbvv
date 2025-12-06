import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ContactCard = ({ contact, onDelete }) => {
  // Get initials for avatar
  const getInitials = (name) => {
    if (!name) return '??';
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Avatar color based on name
  const getAvatarColor = (name) => {
    const colors = [
      '#2f95dc', // Blue
      '#10b981', // Green
      '#8b5cf6', // Purple
      '#f59e0b', // Amber
      '#ef4444', // Red
    ];
    const charSum = name.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
    return colors[charSum % colors.length];
  };

  return (
    <View style={styles.card}>
      <View style={styles.cardContent}>
        {/* Avatar */}
        <View style={[
          styles.avatar,
          { backgroundColor: getAvatarColor(contact.name) }
        ]}>
          <Text style={styles.avatarText}>{getInitials(contact.name)}</Text>
        </View>
        
        {/* Contact Info */}
        <View style={styles.contactInfo}>
          <Text style={styles.contactName} numberOfLines={1}>
            {contact.name}
          </Text>
          <View style={styles.detailRow}>
            <Ionicons name="call-outline" size={16} color="#666" style={styles.detailIcon} />
            <Text style={styles.contactPhone} numberOfLines={1}>
              {contact.phone}
            </Text>
          </View>
          
          {contact.email && (
            <View style={styles.detailRow}>
              <Ionicons name="mail-outline" size={16} color="#666" style={styles.detailIcon} />
              <Text style={styles.contactEmail} numberOfLines={1}>
                {contact.email}
              </Text>
            </View>
          )}
        </View>
        
        {/* Delete Button */}
        <TouchableOpacity 
          style={styles.deleteButton}
          onPress={onDelete}
        >
          <Ionicons name="trash-outline" size={22} color="#ef4444" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  detailIcon: {
    marginRight: 8,
    width: 18,
  },
  contactPhone: {
    fontSize: 15,
    color: '#555',
    flex: 1,
  },
  contactEmail: {
    fontSize: 14,
    color: '#777',
    fontStyle: 'italic',
    flex: 1,
  },
  deleteButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
  },
});

export default ContactCard;