export const emailRegex = '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$';
export const passwordRegex =
    '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&#])[A-Za-z\\d@$!%*?&#]{8,}$';
export const fullNameRegex = '^(?=.{2,30}$)[a-zA-Z]+(?:[\\s-][a-zA-Z]+)*$';
export const phoneNumberRegex = '^0\\d{9,10}$';
