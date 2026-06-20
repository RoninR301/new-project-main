const KEY =
  "developerWorkspaceRecovery";

export function saveRecovery(data) {

  try {

    localStorage.setItem(
      KEY,
      JSON.stringify(data)
    );

    return true;

  } catch (err) {

    console.error(
      "Recovery Save Failed",
      err
    );

    return false;
  }

}

export function loadRecovery() {

  try {

    const raw =
      localStorage.getItem(KEY);

    if (!raw) {
      return null;
    }

    return JSON.parse(raw);

  } catch (err) {

    console.error(
      "Recovery Load Failed",
      err
    );

    return null;
  }

}

export function clearRecovery() {

  try {

    localStorage.removeItem(
      KEY
    );

    return true;

  } catch (err) {

    console.error(
      "Recovery Clear Failed",
      err
    );

    return false;
  }

}