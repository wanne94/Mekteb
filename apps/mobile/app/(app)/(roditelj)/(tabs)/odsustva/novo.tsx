import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Platform,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useParentChildren } from "@/lib/hooks/useParent";
import { useCreateOdsustvo } from "@/lib/hooks/useOdsustva";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { LoadingScreen } from "@/components/shared/LoadingScreen";
import { formatDateShort } from "@/lib/utils/helpers";

/**
 * Format date for display (using standard dd.mm.yyyy format)
 */
function formatDate(date: Date): string {
  return formatDateShort(date);
}

/**
 * Format date for API (YYYY-MM-DD)
 */
function formatDateForApi(date: Date): string {
  return date.toISOString().split("T")[0];
}

/**
 * Novo Odsustvo (New Absence) Screen
 *
 * Form for reporting a new absence:
 * - Child selector (dropdown)
 * - Date picker (start and end date)
 * - Reason textarea
 * - Submit button
 */
export default function NovoOdsustvoScreen() {
  const router = useRouter();
  const { data: children, isLoading: childrenLoading } = useParentChildren();
  const createOdsustvo = useCreateOdsustvo();

  const [selectedChildId, setSelectedChildId] = useState<number | null>(null);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [reason, setReason] = useState("");
  const [showChildPicker, setShowChildPicker] = useState(false);
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);
  const [errors, setErrors] = useState<{
    child?: string;
    dates?: string;
    reason?: string;
  }>({});

  const selectedChild = children?.find((c) => c.id === selectedChildId);

  const validate = (): boolean => {
    const newErrors: typeof errors = {};

    if (!selectedChildId) {
      newErrors.child = "Odaberite dijete";
    }

    if (endDate < startDate) {
      newErrors.dates = "Datum zavrsetka mora biti nakon datuma pocetka";
    }

    if (!reason.trim()) {
      newErrors.reason = "Unesite razlog odsustva";
    } else if (reason.trim().length < 10) {
      newErrors.reason = "Razlog mora imati najmanje 10 karaktera";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      await createOdsustvo.mutateAsync({
        childId: selectedChildId!,
        startDate: formatDateForApi(startDate),
        endDate: formatDateForApi(endDate),
        reason: reason.trim(),
      });

      Alert.alert("Uspjesno", "Odsustvo je uspjesno prijavljeno.", [
        { text: "OK", onPress: () => router.back() },
      ]);
    } catch (error) {
      Alert.alert(
        "Greska",
        "Doslo je do greske prilikom prijave odsustva. Pokusajte ponovo."
      );
    }
  };

  if (childrenLoading) {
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
          Nova najava odsustva
        </Text>
      </View>

      <ScrollView
        className="flex-1 px-4 pt-4"
        showsVerticalScrollIndicator={false}
        testID="novo-odsustvo-scroll"
      >
        {/* Child Selector */}
        <View className="mb-4">
          <Text className="text-text-primary font-medium mb-2">Dijete *</Text>
          <TouchableOpacity
            className={`bg-white border rounded-lg px-4 py-3 flex-row items-center justify-between ${
              errors.child ? "border-error-500" : "border-border"
            }`}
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
                : "Odaberite dijete"}
            </Text>
            <Feather
              name={showChildPicker ? "chevron-up" : "chevron-down"}
              size={20}
              color="#64748b"
            />
          </TouchableOpacity>
          {errors.child && (
            <Text className="text-error-500 text-sm mt-1">{errors.child}</Text>
          )}

          {/* Child Options */}
          {showChildPicker && (
            <Card className="mt-2">
              {children?.map((child) => (
                <TouchableOpacity
                  key={child.id}
                  className={`py-3 px-2 border-b border-border ${
                    selectedChildId === child.id ? "bg-primary-50" : ""
                  }`}
                  onPress={() => {
                    setSelectedChildId(child.id);
                    setShowChildPicker(false);
                    setErrors({ ...errors, child: undefined });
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

        {/* Date Range */}
        <View className="mb-4">
          <Text className="text-text-primary font-medium mb-2">
            Period odsustva *
          </Text>

          <View className="flex-row">
            {/* Start Date */}
            <View className="flex-1 mr-2">
              <Text className="text-text-secondary text-sm mb-1">Od</Text>
              <TouchableOpacity
                className="bg-white border border-border rounded-lg px-4 py-3 flex-row items-center"
                onPress={() => setShowStartPicker(true)}
                testID="start-date-picker"
              >
                <Feather name="calendar" size={18} color="#64748b" />
                <Text className="text-text-primary ml-2">
                  {formatDate(startDate)}
                </Text>
              </TouchableOpacity>
            </View>

            {/* End Date */}
            <View className="flex-1 ml-2">
              <Text className="text-text-secondary text-sm mb-1">Do</Text>
              <TouchableOpacity
                className="bg-white border border-border rounded-lg px-4 py-3 flex-row items-center"
                onPress={() => setShowEndPicker(true)}
                testID="end-date-picker"
              >
                <Feather name="calendar" size={18} color="#64748b" />
                <Text className="text-text-primary ml-2">
                  {formatDate(endDate)}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {errors.dates && (
            <Text className="text-error-500 text-sm mt-1">{errors.dates}</Text>
          )}
        </View>

        {/* Date Pickers */}
        {showStartPicker && (
          <DateTimePicker
            value={startDate}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            minimumDate={new Date()}
            onChange={(event, date) => {
              setShowStartPicker(Platform.OS === "ios");
              if (date) {
                setStartDate(date);
                if (date > endDate) {
                  setEndDate(date);
                }
                setErrors({ ...errors, dates: undefined });
              }
            }}
          />
        )}

        {showEndPicker && (
          <DateTimePicker
            value={endDate}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            minimumDate={startDate}
            onChange={(event, date) => {
              setShowEndPicker(Platform.OS === "ios");
              if (date) {
                setEndDate(date);
                setErrors({ ...errors, dates: undefined });
              }
            }}
          />
        )}

        {/* Reason */}
        <View className="mb-6">
          <Text className="text-text-primary font-medium mb-2">
            Razlog odsustva *
          </Text>
          <TextInput
            className={`bg-white border rounded-lg px-4 py-3 text-text-primary min-h-[120px] ${
              errors.reason ? "border-error-500" : "border-border"
            }`}
            placeholder="Unesite razlog odsustva..."
            placeholderTextColor="#94a3b8"
            value={reason}
            onChangeText={(text) => {
              setReason(text);
              setErrors({ ...errors, reason: undefined });
            }}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            testID="reason-input"
          />
          {errors.reason && (
            <Text className="text-error-500 text-sm mt-1">{errors.reason}</Text>
          )}
          <Text className="text-text-secondary text-xs mt-1">
            {reason.length}/500 karaktera
          </Text>
        </View>

        {/* Submit Button */}
        <Button
          onPress={handleSubmit}
          isLoading={createOdsustvo.isPending}
          disabled={createOdsustvo.isPending}
          className="mb-8"
          testID="submit-button"
        >
          Prijavi odsustvo
        </Button>
      </ScrollView>
    </SafeAreaView>
  );
}
