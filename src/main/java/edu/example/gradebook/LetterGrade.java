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
        // TODO: 校验参数，非法输入抛出 IllegalArgumentException，并提供清楚的提示。
        // TODO: 按照 90、80、70、60 的分界返回 A、B、C、D、F。
        throw new UnsupportedOperationException("TODO: implement LetterGrade.of");
    }
}
