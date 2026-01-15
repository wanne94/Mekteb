import React from "react";
import { View, Text, TouchableOpacity, Alert } from "react-native";
import { Feather } from "@expo/vector-icons";
import { Odsustvo, OdsustvoStatus } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

interface OdsustvoCardProps {
  odsustvo: Odsustvo;
  onDelete?: (id: number) => void;
  onPress?: () => void;
  isDeleting?: boolean;
  testID?: string;
}

/**
 * Get status badge variant based on status
 * Usklađeno sa Prisma schema - koristi NAJAVLJENO/EVIDENTIRANO
 */
function getStatusVariant(
  status: OdsustvoStatus
): "warning" | "success" {
  switch (status) {
    case "NAJAVLJENO":
      return "warning";
    case "EVIDENTIRANO":
      return "success";
    default:
      return "warning";
  }
}

/**
 * Get status label in Bosnian
 * Usklađeno sa Prisma schema - koristi NAJAVLJENO/EVIDENTIRANO
 */
function getStatusLabel(status: OdsustvoStatus): string {
  switch (status) {
    case "NAJAVLJENO":
      return "Najavljeno";
    case "EVIDENTIRANO":
      return "Evidentirano";
    default:
      return status;
  }
}

/**
 * Format date for display
 */
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("bs-BA", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/**
 * Format date range
 */
function formatDateRange(startDate: string, endDate: string): string {
  const start = new Date(startDate);
  const end = new Date(endDate);

  if (start.toDateString() === end.toDateString()) {
    return formatDate(startDate);
  }

  return `${formatDate(startDate)} - ${formatDate(endDate)}`;
}

/**
 * OdsustvoCard Component
 *
 * Displays an absence record with:
 * - Child name
 * - Date range
 * - Reason
 * - Status badge
 * - Delete button (for pending only)
 */
export function OdsustvoCard({
  odsustvo,
  onDelete,
  onPress,
  isDeleting,
  testID,
}: OdsustvoCardProps) {
  const handleDelete = () => {
    Alert.alert(
      "Brisanje odsustva",
      "Da li ste sigurni da zelite obrisati ovu najavu odsustva?",
      [
        { text: "Odustani", style: "cancel" },
        {
          text: "Obrisi",
          style: "destructive",
          onPress: () => onDelete?.(odsustvo.id),
        },
      ]
    );
  };

  const isNajavljeno = odsustvo.status === "NAJAVLJENO";

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
      disabled={!onPress}
      testID={testID}
    >
      <Card className="mb-3">
        {/* Header */}
        <View className="flex-row items-center justify-between mb-3">
          <View className="flex-row items-center flex-1">
            <View className="bg-primary-100 rounded-full p-2 mr-3">
              <Feather name="calendar" size={18} color="#E5A800" />
            </View>
            <View className="flex-1">
              <Text className="text-text-primary font-semibold">
                {odsustvo.childName}
              </Text>
              <Text className="text-text-secondary text-sm">
                {formatDateRange(odsustvo.startDate, odsustvo.endDate)}
              </Text>
            </View>
          </View>
          <Badge variant={getStatusVariant(odsustvo.status)}>
            {getStatusLabel(odsustvo.status)}
          </Badge>
        </View>

        {/* Reason */}
        <View className="bg-surface rounded-lg p-3 mb-3">
          <Text className="text-text-secondary text-sm mb-1">Razlog:</Text>
          <Text className="text-text-primary">{odsustvo.reason}</Text>
        </View>

        {/* Review info (if reviewed) */}
        {odsustvo.reviewedBy && (
          <View className="flex-row items-center mb-3">
            <Feather name="check-circle" size={14} color="#64748b" />
            <Text className="text-text-secondary text-xs ml-1">
              Pregledao: {odsustvo.reviewedBy}
              {odsustvo.reviewedAt && ` - ${formatDate(odsustvo.reviewedAt)}`}
            </Text>
          </View>
        )}

        {/* Review note (if exists) */}
        {odsustvo.reviewNote && (
          <View className="bg-warning-50 rounded-lg p-3 mb-3">
            <Text className="text-warning-700 text-sm">
              {odsustvo.reviewNote}
            </Text>
          </View>
        )}

        {/* Footer */}
        <View className="flex-row items-center justify-between">
          <Text className="text-text-secondary text-xs">
            Prijavljeno: {formatDate(odsustvo.createdAt)}
          </Text>

          {/* Delete button (only for najavljeno) */}
          {isNajavljeno && onDelete && (
            <TouchableOpacity
              onPress={handleDelete}
              disabled={isDeleting}
              className="flex-row items-center"
              testID={`${testID}-delete`}
            >
              <Feather
                name="trash-2"
                size={16}
                color={isDeleting ? "#94a3b8" : "#ef4444"}
              />
              <Text
                className={`ml-1 text-sm ${
                  isDeleting ? "text-text-secondary" : "text-error-500"
                }`}
              >
                Obrisi
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </Card>
    </TouchableOpacity>
  );
}

/**
 * Compact version for lists
 */
export function OdsustvoCardCompact({
  odsustvo,
  onPress,
  testID,
}: Omit<OdsustvoCardProps, "onDelete" | "isDeleting">) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      testID={testID}
    >
      <View className="flex-row items-center py-3 px-4 bg-white border-b border-border">
        {/* Icon */}
        <View
          className={`w-10 h-10 rounded-full items-center justify-center mr-3 ${
            odsustvo.status === "NAJAVLJENO"
              ? "bg-warning-100"
              : "bg-success-100"
          }`}
        >
          <Feather
            name={
              odsustvo.status === "NAJAVLJENO"
                ? "clock"
                : "check"
            }
            size={18}
            color={
              odsustvo.status === "NAJAVLJENO"
                ? "#f59e0b"
                : "#10b981"
            }
          />
        </View>

        {/* Content */}
        <View className="flex-1">
          <Text className="text-text-primary font-medium">
            {odsustvo.childName}
          </Text>
          <Text className="text-text-secondary text-sm" numberOfLines={1}>
            {formatDateRange(odsustvo.startDate, odsustvo.endDate)}
          </Text>
        </View>

        {/* Status */}
        <Badge variant={getStatusVariant(odsustvo.status)}>
          {getStatusLabel(odsustvo.status)}
        </Badge>
      </View>
    </TouchableOpacity>
  );
}

/**
 * Empty state for odsustva list
 */
export function OdsustvoEmptyState() {
  return (
    <View className="flex-1 items-center justify-center p-6">
      <View className="bg-surface rounded-full p-4 mb-4">
        <Feather name="calendar" size={48} color="#94a3b8" />
      </View>
      <Text className="text-text-primary text-xl font-bold text-center mb-2">
        Nema odsustva
      </Text>
      <Text className="text-text-secondary text-center">
        Prijavljena odsustva ce se prikazati ovdje
      </Text>
    </View>
  );
}
