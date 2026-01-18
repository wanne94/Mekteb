import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useStudent, useSendStudentMessage } from "@/lib/hooks";
import { Button } from "@/components/ui/Button";
import { LoadingScreen } from "@/components/shared/LoadingScreen";

/**
 * Nova Poruka (New Message) Screen - DIJETE
 *
 * Simple form for sending a message to mualim:
 * - Subject input
 * - Message body textarea
 * - Submit button
 *
 * Note: Recipient (mualim) is automatically determined
 */
export default function NovaPorukaDijeteScreen() {
  const router = useRouter();

  // Get student profile to show mualim info
  const { data: student, isLoading: studentLoading } = useStudent();
  const sendMessage = useSendStudentMessage();

  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [errors, setErrors] = useState<{
    subject?: string;
    body?: string;
  }>({});

  const validate = (): boolean => {
    const newErrors: typeof errors = {};

    if (!subject.trim()) {
      newErrors.subject = "Unesite predmet poruke";
    }

    if (!body.trim()) {
      newErrors.body = "Unesite sadrzaj poruke";
    } else if (body.trim().length < 10) {
      newErrors.body = "Poruka mora imati najmanje 10 karaktera";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      await sendMessage.mutateAsync({
        title: subject.trim(),
        content: body.trim(),
      });

      Alert.alert("Uspjesno", "Poruka je uspjesno poslana mualim-u.", [
        { text: "OK", onPress: () => router.back() },
      ]);
    } catch (error) {
      Alert.alert(
        "Greska",
        "Doslo je do greske prilikom slanja poruke. Pokusajte ponovo."
      );
    }
  };

  if (studentLoading) {
    return <LoadingScreen message="Ucitavanje..." />;
  }

  // Check if student has mualim
  const hasMualim = student?.mualim;

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      {/* Header */}
      <View className="flex-row items-center px-4 py-3 border-b border-border bg-white">
        <TouchableOpacity
          onPress={() => router.back()}
          className="mr-3"
          testID="back-button"
        >
          <Feather name="x" size={24} color="#1e293b" />
        </TouchableOpacity>
        <Text className="text-text-primary font-semibold text-lg flex-1">
          Nova poruka
        </Text>
      </View>

      <ScrollView
        className="flex-1 px-4 pt-4"
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        testID="nova-poruka-scroll"
      >
        {/* Recipient Info (Read-only) */}
        <View className="mb-4">
          <Text className="text-text-primary font-medium mb-2">Primalac</Text>
          <View className="bg-gray-100 border border-border rounded-lg px-4 py-3">
            {hasMualim ? (
              <View className="flex-row items-center">
                <View className="w-10 h-10 rounded-full bg-primary-100 items-center justify-center mr-3">
                  <Text className="text-primary-600 font-semibold">
                    {student.mualim!.firstName[0]}
                    {student.mualim!.lastName[0]}
                  </Text>
                </View>
                <View>
                  <Text className="text-text-primary font-medium">
                    {student.mualim!.firstName} {student.mualim!.lastName}
                  </Text>
                  <Text className="text-text-secondary text-sm">
                    Vas mualim
                  </Text>
                </View>
              </View>
            ) : (
              <Text className="text-text-secondary">
                Nemate dodijeljenog mualima
              </Text>
            )}
          </View>
        </View>

        {/* No Mualim Warning */}
        {!hasMualim && (
          <View className="bg-warning-50 border border-warning-200 rounded-lg p-4 mb-4">
            <View className="flex-row items-start">
              <Feather
                name="alert-triangle"
                size={20}
                color="#f59e0b"
                style={{ marginRight: 12, marginTop: 2 }}
              />
              <View className="flex-1">
                <Text className="text-warning-800 font-medium mb-1">
                  Nemate dodijeljenog mualima
                </Text>
                <Text className="text-warning-700 text-sm">
                  Da biste mogli slati poruke, morate imati dodijeljenog
                  mualima. Molimo kontaktirajte administratora.
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* Subject */}
        <View className="mb-4">
          <Text className="text-text-primary font-medium mb-2">Predmet *</Text>
          <TextInput
            className={`bg-white border rounded-lg px-4 py-3 text-text-primary ${
              errors.subject ? "border-error-500" : "border-border"
            }`}
            placeholder="Unesite predmet poruke..."
            placeholderTextColor="#94a3b8"
            value={subject}
            onChangeText={(text) => {
              setSubject(text);
              setErrors({ ...errors, subject: undefined });
            }}
            editable={hasMualim}
            testID="subject-input"
          />
          {errors.subject && (
            <Text className="text-error-500 text-sm mt-1">{errors.subject}</Text>
          )}
        </View>

        {/* Body */}
        <View className="mb-6">
          <Text className="text-text-primary font-medium mb-2">
            Sadrzaj poruke *
          </Text>
          <TextInput
            className={`bg-white border rounded-lg px-4 py-3 text-text-primary min-h-[150px] ${
              errors.body ? "border-error-500" : "border-border"
            }`}
            placeholder="Unesite sadrzaj poruke..."
            placeholderTextColor="#94a3b8"
            value={body}
            onChangeText={(text) => {
              setBody(text);
              setErrors({ ...errors, body: undefined });
            }}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
            editable={hasMualim}
            testID="body-input"
          />
          {errors.body && (
            <Text className="text-error-500 text-sm mt-1">{errors.body}</Text>
          )}
          <Text className="text-text-secondary text-xs mt-1">
            {body.length}/2000 karaktera
          </Text>
        </View>

        {/* Submit Button */}
        <Button
          onPress={handleSubmit}
          isLoading={sendMessage.isPending}
          disabled={sendMessage.isPending || !hasMualim}
          className="mb-8"
          testID="submit-button"
        >
          Posalji poruku
        </Button>
      </ScrollView>
    </SafeAreaView>
  );
}
