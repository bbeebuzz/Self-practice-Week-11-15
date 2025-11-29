const state = { user: null };

export function signIn(name) {
  state.user = { name, time: new Date().toISOString() };
}

export function signOut() {
  state.user = null;
}

export function getUser() {
  return state.user;
}
