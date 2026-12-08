package edu.example.gradebook;

/** 将平均分转换为成绩等级。 */
public enum LetterGrade {
    A, B, C, D, F;

    /**
     * 将 0～100 的平均分转换为等级。
     *
     * @param average 平均分
     * @return 对应的成绩等级
     * @throws IllegalArgumentException 平均分超出范围或为 NaN
     */
    public static LetterGrade of(double average) {
        if (Double.isNaN(average) || average < 0 || average > 100) {
            throw new IllegalArgumentException("Average must be between 0 and 100: " + average);
        }
        if (average >= 90) {
            return A;
        }
        if (average >= 80) {
            return B;
        }
        if (average >= 70) {
            return C;
        }
        if (average >= 60) {
            return D;
        }
        return F;
    }
}
