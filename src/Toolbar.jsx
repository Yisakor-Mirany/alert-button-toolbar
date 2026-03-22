import AlertButton from "./AlertButton";

function Toolbar() {
  return (
    <div>
      <h2>Toolbar</h2>

      {/* ========================= */}
      {/* ✅ NORMAL TEST CASES */}
      {/* ========================= */}

      {/* Test Case 1: Play button */}
      <AlertButton message="Playing music">
        Play
      </AlertButton>

      {/* Test Case 2: Upload button */}
      <AlertButton message="Uploading file">
        Upload
      </AlertButton>

      {/* Test Case 3: Delete button */}
      <AlertButton message="Item deleted">
        Delete
      </AlertButton>

      {/* ========================= */}
      {/* ⚠️ EDGE TEST CASES */}
      {/* ========================= */}

      {/* Test Case 4: Empty message */}
      <AlertButton message="">
        Empty Message
      </AlertButton>

      {/* Test Case 5: Long message */}
      <AlertButton message="This is a very very long alert message to test how the system handles long text in alerts.">
        Long Message
      </AlertButton>

      {/* Test Case 6: Special characters */}
      <AlertButton message="⚠️ Error! @#$%^&*()">
        Special Characters
      </AlertButton>

    </div>
  );
}

export default Toolbar;