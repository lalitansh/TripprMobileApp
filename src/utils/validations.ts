export const validateEmail = (email: string): RegExpMatchArray | null => {
  return email.match(/^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
};

export const validateGST = (gstNumber: string): RegExpMatchArray | null => {
  return gstNumber.match(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}[Z]{1}[0-9A-Z]{1}$/)
}

export const capitalizeFirstLetter = (inputString: string): string => {
  return `${inputString.charAt(0).toUpperCase()}${inputString.slice(1)}`;
}

export const validatePassword = (password : string) : RegExpMatchArray | null => {
  return password.match(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/)
}
