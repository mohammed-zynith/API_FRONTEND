export interface User {
  id: number;
  email: string;
  username: string;
  first_name: string;
  last_name: string;
  phone_number: string | null;
  is_email_verified: boolean;
  is_phone_verified: boolean;
  role: string;
  auth_provider: string;
  password_setup_required: boolean;
  created_at: string;
  updated_at: string;
  profile: UserProfile;
}

export interface UserProfile {
  profile_picture: string | null;
  profile_picture_url: string;
  date_of_birth: string | null;
  age: number | null;
  gender: string | null;
  blood_group: string | null;
  height_cm: string | null;
  weight_kg: string | null;
  distance_unit: string;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}
