import { useState, useEffect } from "react";
import { Eye, EyeOff, Anchor } from "lucide-react";
import backgroundImage from "../../assets/images/boa_wallpaper.png";
import loginIcon from "../../assets/images/svgs/remit/login_icon.svg";
import toast from "react-hot-toast";
// import { signIn } from "../../api/login";
import { handleAPIError } from "../../utils/errorHandler";
import Cookies from "universal-cookie";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Clear any existing toasts when component mounts
    toast.dismiss();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Clear any previous toasts
    toast.dismiss();

    // Basic validation
    if (!username || !password) {
      toast.error("Please enter both username and password");
      return;
    }

    if (password.length < 8) {
      toast.error("Password must be at least 8 characters long");
      return;
    }

    setLoading(true);

    try {
      // const response = await signIn({ username, password });

      // if (response && response.data) {
      //   const { status, status_code, access_token, refresh_token, user } =
      //     response.data;

      //   const isSuccess =
      //     (status === 200 || status_code === 200) && access_token;

      //   if (isSuccess) {
      //     const cookies = new Cookies();
      //     cookies.set("remit_token", access_token, { path: "/" });
      //     cookies.set("remit_refresh_token", refresh_token, { path: "/" });
      //     if (user) {
      //       cookies.set("remit_user", JSON.stringify(user), { path: "/" });
      //     }

      //     toast.success("Login successful!");

      //     window.location.href = "/dashboard";
      //   } else {
      //     console.log("Login failed - status or token issue");
      //     if (status_code === 401) {
      //       toast.error("Invalid email or password");
      //     } else {
      //       toast.error("Login failed. Please check your credentials.");
      //     }
      //   }
      // } else {
      //   console.log("Invalid response structure");
      //   toast.error("Invalid response from server");
      // }
      if (username === "admin" && password === "pass@123") {
        const access_token =
          "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY3ZGQ5MjY1OWM5ODkzNWU1ODZiMTQwYyIsImV4cCI6MTc1OTkxMTY0N30._LNZjNAOZwCcxKFH46xLFO0uv_LfH1iMt-KFFbRQUw0";
        const refresh_token =
          "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY3ZGQ5MjY1OWM5ODkzNWU1ODZiMTQwYyIsImV4cCI6MTc1OTkxMTY0N30._LNZjNAOZwCcxKFH46xLFO0uv_LfH1iMt-KFFbRQUw0";
        const user = {
          id: "67dd92659c98935e586b140c",
          firstname: "Admin",
          middlename: "Admin",
          lastname: "Admin",
          email: "admin@hrms.com",
          role: "SUPERUSER",
          address: "123 Main St, Anytown, USA",
        };

        toast.success("Login successful!");
        const cookies = new Cookies();
        cookies.set("remit_token", access_token, { path: "/" });
        cookies.set("remit_refresh_token", refresh_token, { path: "/" });
        if (user) {
          cookies.set("remit_user", JSON.stringify(user), { path: "/" });
        }
        window.location.href = "/dashboard";
      } else {
        toast.error("Invalid email or password");
      }
    } catch (error: unknown) {
      // Use the centralized error handler
      const structuredError = handleAPIError(error);

      console.error("Login error:", structuredError);
      toast.error(structuredError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="relative flex w-full min-h-screen items-center justify-center"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="absolute top-6 left-6 flex items-center gap-4">
        <Anchor className="w-12 h-12" />
        <div className="flex flex-col ">
          <p className="text-white text-[20px] font-semibold">HRMS Project</p>
        </div>
      </div>
      <div className="flex justify-center items-center rounded-[16px] bg-white mt-20">
        <div className="w-full max-w-[521px] bg-white rounded-lg shadow-2xl pt-8 pb-10 px-10 overflow-hidden">
          <div className="flex flex-col border-b border-[#E3E3E3] pb-2">
            <p className="text-[#F1AB15] text-base">
              Hello, Welcome Back to....
            </p>
            <p className="text-[24px] font-normal mb-4">HRMS Project</p>
          </div>
          <p className="text-[#A8A8A8] text-sm font-normal mb-8 mt-4">
            Please login to continue
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-8 w-full">
            <div className="flex flex-col gap-2 w-full">
              <label
                htmlFor="username"
                className="text-[#747474] text-sm font-normal mb-1"
              >
                Email Address
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                }}
                placeholder="Email Address"
                className="w-full h-[54px] px-4 py-2 border border-[#E3E3E3] rounded-full focus:outline-none focus:ring-2 focus:ring-[#ECAB22] pr-12"
                autoComplete="username"
                style={{
                  fontFamily: "Inter",
                  fontSize: "16px",
                  lineHeight: "100%",
                  letterSpacing: "0%",
                  borderWidth: "1px",
                  borderRadius: "16px",
                }}
                aria-label="Email Address"
              />
            </div>
            <div className="flex flex-col gap-2 mb-2">
              <div className="relative">
                <label
                  htmlFor="password"
                  className="text-[#747474] text-sm font-normal mb-1"
                >
                  Password
                </label>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                  }}
                  placeholder="Password"
                  className="w-full h-[54px] px-4 py-2 border border-[#E3E3E3] rounded-full focus:outline-none focus:ring-2 focus:ring-[#ECAB22] pr-12"
                  autoComplete="current-password"
                  style={{
                    fontFamily: "Inter",
                    fontSize: "16px",
                    lineHeight: "100%",
                    letterSpacing: "0%",
                    borderWidth: "1px",
                    borderRadius: "16px",
                  }}
                  aria-label="Password"
                />
                <button
                  type="button"
                  tabIndex={-1}
                  className="absolute right-4 top-1/2 transform text-[#686868] focus:outline-none"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <Eye className="h-5 w-5" />
                  ) : (
                    <EyeOff className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>
            <div className="relative">
              <button
                type="submit"
                className={`w-full h-[54px] text-[#F1AB15] rounded-[16px] py-3 font-bold text-base transition-opacity duration-150 hover:opacity-90 cursor-pointer
              ${"bg-[#000000]"}`}
                disabled={!username || !password || loading}
                style={{
                  fontFamily: "Inter",
                  fontSize: "16px",
                  fontWeight: 700,
                  lineHeight: "100%",
                  letterSpacing: "0%",
                  textAlign: "center",
                  verticalAlign: "middle",
                  textTransform: "capitalize",
                }}
              >
                {loading ? (
                  <span className="animate-spin inline-block w-5 h-5 border-2 border-[#0B522A] border-t-transparent rounded-full align-middle"></span>
                ) : (
                  "Login"
                )}
              </button>
              <img
                src={loginIcon}
                alt="login icon"
                className="absolute top-1/2 right-0 transform  -translate-y-1/2"
              />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
