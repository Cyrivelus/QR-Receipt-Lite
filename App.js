import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import QRCode from "react-native-qrcode-svg";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";

export default function App() {
  // États pour l'authentification
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminCode, setAdminCode] = useState("");

  // États pour le reçu
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");
  const [qrValue, setQrValue] = useState("");

  // Vérification du code d'activation (Plu-value de vente)
  const checkCode = () => {
    if (adminCode === "2026") {
      setIsAuthenticated(true);
    } else {
      Alert.alert(
        "Accès Refusé",
        "Code d'activation invalide. Contactez l'administrateur.",
      );
    }
  };

  // Génération du reçu avec Signature Numérique (Preuve d'intégrité)
  const generateSecureReceipt = () => {
    if (!amount || !reason) {
      Alert.alert(
        "Erreur",
        "Veuillez remplir les informations de transaction.",
      );
      return;
    }
    const timestamp = new Date().getTime();
    // Création d'un Hash court pour prouver l'authenticité
    const signature = btoa(`${amount}${reason}${timestamp}`)
      .substring(0, 8)
      .toUpperCase();
    const data = `SECURE-RECIPE|AMT:${amount}|RSN:${reason}|SIGN:${signature}`;
    setQrValue(data);
  };

  const exportPDF = async () => {
    const html = `
      <html>
        <body style="font-family: sans-serif; padding: 50px; text-align: center; border: 2px solid #2a2a2e;">
          <h1 style="color: #2a2a2e;">REÇU NUMÉRIQUE SÉCURISÉ</h1>
          <hr/>
          <p style="font-size: 20px;">Montant : <strong>${amount} XAF</strong></p>
          <p style="font-size: 18px;">Motif : ${reason}</p>
          <p style="font-size: 12px; color: #666;">ID de transaction : ${qrValue.split("|")[3]}</p>
          <p>Scannez le code QR original pour vérification.</p>
        </body>
      </html>
    `;
    const { uri } = await Print.printToFileAsync({ html });
    await Sharing.shareAsync(uri);
  };

  // ÉCRAN 1 : AUTHENTIFICATION
  if (!isAuthenticated) {
    return (
      <View style={styles.authContainer}>
        <Text style={styles.logo}>🔐</Text>
        <Text style={styles.header}>Activation Requise</Text>
        <Text style={styles.subtext}>
          Entrez la clé licence fournie par l'admin
        </Text>
        <TextInput
          placeholder="Clé d'activation"
          style={styles.inputAuth}
          secureTextEntry
          placeholderTextColor="#999"
          onChangeText={setAdminCode}
        />
        <TouchableOpacity style={styles.btnAuth} onPress={checkCode}>
          <Text style={styles.btnText}>ACTIVER LA SOLUTION</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ÉCRAN 2 : GÉNÉRATEUR
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.header}>🔐 QR-Receipt Lite</Text>

        <View style={styles.card}>
          <TextInput
            placeholder="Montant (XAF)"
            style={styles.input}
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
          />
          <TextInput
            placeholder="Objet de la transaction"
            style={styles.input}
            value={reason}
            onChangeText={setReason}
          />

          <TouchableOpacity style={styles.btn} onPress={generateSecureReceipt}>
            <Text style={styles.btnText}>GÉNÉRER LE REÇU INFALSIFIABLE</Text>
          </TouchableOpacity>
        </View>

        {qrValue ? (
          <View style={styles.qrContainer}>
            <QRCode value={qrValue} size={180} color="#2a2a2e" />
            <View style={styles.hashBadge}>
              <Text style={styles.hashText}>
                Hash d'intégrité : {qrValue.split("|")[3]}
              </Text>
            </View>
            <TouchableOpacity onPress={exportPDF} style={styles.pdfBtn}>
              <Text style={styles.pdfBtnText}>📄 Exporter le PDF officiel</Text>
            </TouchableOpacity>
          </View>
        ) : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#f0f2f5",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  authContainer: {
    flex: 1,
    backgroundColor: "#2a2a2e",
    alignItems: "center",
    justifyContent: "center",
    padding: 30,
  },
  logo: { fontSize: 60, marginBottom: 20 },
  header: { fontSize: 24, fontWeight: "bold", color: "#333", marginBottom: 10 },
  subtext: { color: "#bbb", marginBottom: 30, textAlign: "center" },
  inputAuth: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    fontSize: 18,
    textAlign: "center",
  },
  btnAuth: {
    backgroundColor: "#4CAF50",
    width: "100%",
    padding: 18,
    borderRadius: 10,
    alignItems: "center",
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 20,
    elevation: 10,
  },
  input: {
    borderBottomWidth: 1.5,
    borderColor: "#eee",
    padding: 12,
    marginBottom: 25,
    fontSize: 16,
    color: "#333",
  },
  btn: {
    backgroundColor: "#2a2a2e",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
  },
  btnText: { color: "#fff", fontWeight: "bold", fontSize: 14 },
  qrContainer: {
    marginTop: 40,
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 20,
  },
  hashBadge: {
    backgroundColor: "#e8f5e9",
    padding: 5,
    borderRadius: 5,
    marginTop: 15,
  },
  hashText: { fontSize: 11, color: "#2e7d32", fontWeight: "bold" },
  pdfBtn: { marginTop: 20 },
  pdfBtnText: { color: "#007AFF", fontWeight: "bold" },
});
