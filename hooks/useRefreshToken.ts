import api from "@/utils/api";
import { useQuery } from "@tanstack/react-query";

const useRefreshToken = () => {
  const { isPending } = useQuery({
    queryKey: ["me"],
    queryFn: async () => {
      const res: ResType = await api.get("auth/refresh-token");
      return res.data;
    },
  });

  return { isPending };
};

export default useRefreshToken;
