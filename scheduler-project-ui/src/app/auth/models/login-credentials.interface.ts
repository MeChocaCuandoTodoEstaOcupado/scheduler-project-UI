export interface LoginCredentials {
  email: string,
  password: string
}

export interface SignUpCredentials extends LoginCredentials {
  rePassword: string,
  role: string
}
