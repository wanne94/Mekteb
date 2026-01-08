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
import { useRouter, useLocalSearchParams } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useMualimi, useParentChildren } from "@/lib/hooks/useParent";
import { useSendMessage } from "@/lib/hooks/useParentMessages";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { LoadingScreen } from "@/components/shared/LoadingScreen";

/**
 * Nova Poruka (New Message) Screen
 *
 * Form for sending a new message:
 * - Mualim selector (dropdown)
 * - Subject input
 * - Message body textarea
 * - Optional: Pre-select mualim from reply
 * - Submit button
 */
export default function NovaPorukaScreem() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    mualimId?: string;
    subject?: string;
  }>();

  const { data: mualimi, isLoading: mualimiLoading } = useMualimi();
  const { data: children } = useParentChildren();
  const sendMessage = useSendMessage();

  const [selectedMualimId, setSelectedMualimId] = useState<number | null>(
    params.mualimId ? parseInt(params.mualimId, 10) : null
  );
  const [selectedChildId, setSelectedChildId] = useState<number | null>(null);
  const [subject, setSubject] = useState(
    params.subject ? `Re: ${params.subject}` : ""
  );
  const [body, setBody] = useState("");
  const [showMualimPicker, setShowMualimPicker] = useState(false);
  const [showChildPicker, setShowChildPicker] = useState(false);
  const [errors, setErrors] = useState<{
    mualim?: string;
    subject?: string;
    body?: string;
  }>({});

  const selectedMualim = mualimi?.find((m) => m.id === selectedMualimId);
  const selectedChild = children?.find((c) => c.id === selectedChildId);

  const validate = (): boolean => {
    const newErrors: typeof errors = {};

    if (!selectedMualimId) {
      newErrors.mualim = "Odaberite mualim-a";
    }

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
        recipientId: selectedMualimId!,
        subject: subject.trim(),
        body: body.trim(),
        childId: selectedChildId || undefined,
      });

      Alert.alert("Uspjesno", "Poruka je uspjesno poslana.", [
        { text: "OK", onPress: () => router.back() },
      ]);
    } catch (error) {
      Alert.alert(
        "Greska",
        "Doslo je do greske prilikom slanja poruke. Pokusajte ponovo."
      );
    }
  };

  if (mualimiLoading) {
    return <LoadingScreen message="Ucitavanje..." />;
  }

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
        {/* Mualim Selector */}
        <View className="mb-4">
          <Text className="text-text-primary font-medium mb-2">Primalac *</Text>
          <TouchableOpacity
            className={`bg-white border rounded-lg px-4 py-3 flex-row items-center justify-between ${
              errors.mualim ? "border-error-500" : "border-border"
            }`}
            onPress={() => setShowMualimPicker(!showMualimPicker)}
            testID="mualim-selector"
          >
            <Text
              className={
                selectedMualim ? "text-text-primary" : "text-text-secondary"
              }
            >
              {selectedMualim
                ? `${selectedMualim.firstName} ${selectedMualim.lastName}`
                : "Odaberite mualim-a"}
            </Text>
            <Feather
              name={showMualimPicker ? "chevron-up" : "chevron-down"}
              size={20}
              color="#64748b"
            />
          </TouchableOpacity>
          {errors.mualim && (
            <Text className="text-error-500 text-sm mt-1">{errors.mualim}</Text>
          )}

          {/* Mualim Options */}
          {showMualimPicker && mualimi && (
            <Card className="mt-2">
              {mualimi.map((mualim) => (
                <TouchableOpacity
                  key={mualim.id}
                  className={`py-3 px-2 border-b border-border ${
                    selectedMualimId === mualim.id ? "bg-primary-50" : ""
                  }`}
                  onPress={() => {
                    setSelectedMualimId(mualim.id);
                    setShowMualimPicker(false);
                    setErrors({ ...errors, mualim: undefined });
                  }}
                  testID={`mualim-option-${mualim.id}`}
                >
                  <Text
                    className={`${
                      selectedMualimId === mualim.id
                        ? "text-primary-600 font-medium"
                        : "text-text-primary"
                    }`}
                  >
                    {mualim.firstName} {mualim.lastName}
                  </Text>
                </TouchableOpacity>
              ))}
            </Card>
          )}
        </View>

        {/* Child Selector (Optional) */}
        {children && children.length > 0 && (
          <View className="mb-4">
            <Text className="text-text-primary font-medium mb-2">
              Vezano za dijete (opciono)
            </Text>
            <TouchableOpacity
              className="bg-white border border-border rounded-lg px-4 py-3 flex-row items-center justify-between"
              onPress={() => setShowChildPicker(!showChildPicker)}
              testID="child-selector"
            >
              <Text
                className={
                  selectedChild ? "text-text-primary" : "text-text-secondary"
                }
              >
                {selectedChild
                  ? `${selectedChild.firstName} ${selectedChild.lastName}`
                  : "Odaberite dijete (opciono)"}
              </Text>
              <Feather
                name={showChildPicker ? "chevron-up" : "chevron-down"}
                size={20}
                color="#64748b"
              />
            </TouchableOpacity>

            {/* Child Options */}
            {showChildPicker && (
              <Card className="mt-2">
                <TouchableOpacity
                  className={`py-3 px-2 border-b border-border ${
                    !selectedChildId ? "bg-primary-50" : ""
                  }`}
                  onPress={() => {
                    setSelectedChildId(null);
                    setShowChildPicker(false);
                  }}
                  testID="child-option-none"
                >
                  <Text
                    className={
                      !selectedChildId
                        ? "text-primary-600 font-medium"
                        : "text-text-secondary"
                    }
                  >
                    Bez odabira
                  </Text>
                </TouchableOpacity>
                {children.map((child) => (
                  <TouchableOpacity
                    key={child.id}
                    className={`py-3 px-2 border-b border-border ${
                      selectedChildId === child.id ? "bg-primary-50" : ""
                    }`}
                    onPress={() => {
                      setSelectedChildId(child.id);
                      setShowChildPicker(false);
                    }}
                    testID={`child-option-${child.id}`}
                  >
                    <Text
                      className={`${
                        selectedChildId === child.id
                          ? "text-primary-600 font-medium"
                          : "text-text-primary"
                      }`}
                    >
                      {child.firstName} {child.lastName}
                    </Text>
                  </TouchableOpacity>
                ))}
              </Card>
            )}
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
          disabled={sendMessage.isPending}
          className="mb-8"
          testID="submit-button"
        >
          Posalji poruku
        </Button>
      </ScrollView>
    </SafeAreaView>
  );
}
