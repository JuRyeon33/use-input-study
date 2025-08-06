import useInput from "../hooks/useInput";

const InputForm = () => {
  const name = useInput("");
  const password = useInput("");

  return (
    <form>
      <div className="flex items-center gap-4">
        <input
          type="text"
          value={name.value}
          onchange={name.onChange}
          placeholder="이름을 입력하세요"
        />
        <button onClick={name.reset}>초기화</button>
        <p>입력된 이름: {name.value}</p>
      </div>

      <div className="flex items-center gap-4">
        <input
          type="password"
          value={password.value}
          onchange={password.onChange}
          placeholder="비밀번호를 입력하세요"
        />
        <button onClick={password.reset}>초기화</button>
        <p>입력된 이름: {password.value}</p>
      </div>
    </form>
  );
};

export default InputForm;
