import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
  type User,
} from "firebase/auth";
import {
  passwordResetSchema,
  signInSchema,
  signUpSchema,
} from "@/features/auth/schemas/authSchemas";
import { getEmailActionCodeSettings } from "@/features/auth/services/authActionService";
import type {
  AuthUser,
  PasswordResetInput,
  SignInInput,
  SignUpInput,
} from "@/features/auth/types/auth.interfaces";
import { profileService } from "@/features/profiles/services/profileService";
import { getFirebaseAuth } from "@/lib/firebase/firebaseAuth";

export async function mapUser(firebaseUser: User): Promise<AuthUser> {
  const tokenResult = await firebaseUser.getIdTokenResult();
  const adminClaim = tokenResult.claims.admin;
  const isAdmin = adminClaim === true;

  return {
    uid: firebaseUser.uid,
    email: firebaseUser.email,
    emailVerified: firebaseUser.emailVerified,
    displayName: firebaseUser.displayName,
    isAdmin,
  };
}

export async function signUp(input: SignUpInput): Promise<AuthUser> {
  const parsed = signUpSchema.parse(input);
  const auth = getFirebaseAuth();

  const credential = await createUserWithEmailAndPassword(auth, parsed.email, parsed.password);
  // Register the profile creation synchronously so the auth state listener's
  // `ensureProfileExists` reuses this promise instead of issuing a second,
  // conflicting write.
  const profilePromise = profileService.createSignupProfile(
    { uid: credential.user.uid, email: credential.user.email },
    parsed.displayName,
    parsed.institution,
  );
  await updateProfile(credential.user, { displayName: parsed.displayName });
  await profilePromise;
  await sendEmailVerification(credential.user, getEmailActionCodeSettings());

  return mapUser(credential.user);
}

export async function signIn(input: SignInInput): Promise<AuthUser> {
  const parsed = signInSchema.parse(input);
  const auth = getFirebaseAuth();
  const credential = await signInWithEmailAndPassword(auth, parsed.email, parsed.password);
  return mapUser(credential.user);
}

export async function signOut(): Promise<void> {
  await firebaseSignOut(getFirebaseAuth());
}

export async function resetPassword(input: PasswordResetInput): Promise<void> {
  const parsed = passwordResetSchema.parse(input);
  await sendPasswordResetEmail(
    getFirebaseAuth(),
    parsed.email,
    getEmailActionCodeSettings(),
  );
}

export async function getCurrentAuthUser(): Promise<AuthUser | null> {
  const auth = getFirebaseAuth();
  const user = auth.currentUser;
  if (!user) {
    return null;
  }
  return mapUser(user);
}

export const authService = {
  signUp,
  signIn,
  signOut,
  resetPassword,
  mapUser,
  getCurrentAuthUser,
};
