import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  Alert,
  useColorScheme,
} from "react-native";
import * as Clipboard from "expo-clipboard";

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef(null);

  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const theme = {
    background: isDark ? "#121212" : "#f2f2f2",
    bubbleUser: isDark ? "#4CAF50" : "#dcf8c6",
    bubbleAI: isDark ? "#2a2a2a" : "#ffffff",
    text: isDark ? "#ffffff" : "#000000",
    inputBackground: isDark ? "#1e1e1e" : "#fff",
    border: isDark ? "#333" : "#ccc",
  };

  const styles = getStyles(theme);

  const API_URL = ""; // colab de printlediğin api /chat koyduğunu burayada yapıştır

  const sendMessage = async () => {
    if (!input.trim()) return;

    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    const userMessage = { role: "user", text: input, time: now };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage.text }),
      });

      const data = await response.json();
      const aiMessage = {
        role: "ai",
        text: data.response,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "Error: Cannot reach API." },
      ]);
    } finally {
      setIsTyping(false);
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  };

  const renderItem = ({ item }) => {
    const handleLongPress = () => {
      if (item.role === "ai") {
        Clipboard.setStringAsync(item.text);
        Alert.alert("Copied", "AI message copied to clipboard.");
      }
    };

    return (
      <TouchableOpacity
        onLongPress={handleLongPress}
        activeOpacity={0.7}
        delayLongPress={300}
      >
        <View
          style={[
            styles.bubble,
            item.role === "user" ? styles.user : styles.ai,
          ]}
        >
          <Text style={styles.messageText}>{item.text}</Text>
          {item.time && <Text style={styles.timestamp}>{item.time}</Text>}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={[styles.container]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
        keyboardVerticalOffset={90}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderItem}
          keyExtractor={(_, index) => index.toString()}
          contentContainerStyle={styles.messageContainer}
          onContentSizeChange={() =>
            flatListRef.current?.scrollToEnd({ animated: true })
          }
        />

        {isTyping && (
          <View style={[styles.bubble, styles.ai]}>
            <Text style={styles.messageText}>Typing...</Text>
          </View>
        )}

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder="Type your message..."
            placeholderTextColor="#999"
            multiline
          />
          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Text style={styles.sendText}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const getStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    messageContainer: {
      padding: 12,
    },
    bubble: {
      padding: 12,
      borderRadius: 16,
      marginBottom: 12,
      maxWidth: "80%",
    },
    user: {
      backgroundColor: theme.bubbleUser,
      alignSelf: "flex-end",
    },
    ai: {
      backgroundColor: theme.bubbleAI,
      alignSelf: "flex-start",
    },
    messageText: {
      fontSize: 16,
      color: theme.text,
    },
    timestamp: {
      fontSize: 12,
      color: "#888",
      marginTop: 4,
      alignSelf: "flex-end",
    },
    inputContainer: {
      flexDirection: "row",
      padding: 10,
      borderTopWidth: 1,
      borderColor: theme.border,
      backgroundColor: theme.inputBackground,
      alignItems: "flex-end",
    },
    input: {
      flex: 1,
      minHeight: 40,
      maxHeight: 100,
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 20,
      paddingHorizontal: 15,
      paddingVertical: 10,
      fontSize: 16,
      backgroundColor: theme.inputBackground,
      color: theme.text,
    },
    sendButton: {
      backgroundColor: "#4CAF50",
      paddingHorizontal: 18,
      paddingVertical: 10,
      borderRadius: 20,
      marginLeft: 10,
    },
    sendText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "600",
    },
  });
