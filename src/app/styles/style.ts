import { StyleSheet } from 'react-native';

// ===== Dark theme palette =====
export const colors = {
    bg: '#0D0D0D',        // พื้นหลังหลัก (เกือบดำ)
    card: '#1A1A1A',      // พื้นหลังการ์ด/section
    accent: '#8B5CF6',    // สีเน้น (ม่วง)
    text: '#F5F5F5',      // ตัวอักษรหลัก (ขาวนวล)
    textMuted: '#A0A0A0', // ตัวอักษรรอง (เทาอ่อน)
    border: '#2A2A2A',    // เส้นแบ่ง/ขอบ
};

// ===== Fonts (Inter) =====
export const fonts = {
    regular: 'Inter_400Regular',
    medium: 'Inter_500Medium',
    bold: 'Inter_700Bold',
};

export const mainStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bg,
    },
    // หัวข้อใหญ่ของหน้า
    title: {
        fontSize: 26,
        fontFamily: fonts.bold,
        color: colors.accent,
        paddingHorizontal: 16,
        paddingTop: 18,
        paddingBottom: 8,
    },
    // การ์ด/section พร้อม soft glow สี accent
    card: {
        backgroundColor: colors.card,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.border,
        padding: 16,
        marginHorizontal: 16,
        marginVertical: 8,
        shadowColor: colors.accent,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.25,
        shadowRadius: 12,
        elevation: 4,
    },
    button: {
        backgroundColor: colors.accent,
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 16,
        marginVertical: 8,
        width: 240,
        alignItems: 'center',
        shadowColor: colors.accent,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 14,
        elevation: 6,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontFamily: fonts.bold,
    },
    // หัวข้อย่อยในการ์ด
    heading: {
        fontSize: 18,
        fontFamily: fonts.bold,
        color: colors.text,
    },
    bodyText: {
        fontSize: 15,
        fontFamily: fonts.regular,
        color: colors.text,
        lineHeight: 22,
    },
    mutedText: {
        fontSize: 14,
        fontFamily: fonts.regular,
        color: colors.textMuted,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
});
