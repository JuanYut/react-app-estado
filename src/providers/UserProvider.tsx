import { ReactNode, useState } from "react";
import UserContext from "../contexts/UserContext";

type Props = {
  children: ReactNode;
};

export default function UserProvider({ children }: Props) {
  const [user, setUser] = useState<{ name: string }>({ name: "Bolita" });

  const toggleLogin = () => {
    setUser({ name: user.name === "Bolita" ? "anonymus" : "Bolita" });
  };

  return (
    <UserContext.Provider value={{ user, toggleLogin }}>
      {children}
    </UserContext.Provider>
  );
}
