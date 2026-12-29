import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";
import PATHS from "config/constants/sub/paths";
import "./bstackAuthStart.scss";

/** Local-only: never start BrowserStack OAuth — send users to rules instead. */
export const BStackAuthStart = () => {
  const navigate = useNavigate();

  useEffect(() => {
    navigate(PATHS.RULES.MY_RULES.ABSOLUTE, { replace: true });
  }, [navigate]);

  return (
    <div className="rq-bstack-auth-start-view">
      <div className="rq-bstack-auth-start-view__content">
        <div className="rq-bstack-auth-start-view__content-title">
          <Spin indicator={<LoadingOutlined spin />} />
          Opening local app...
        </div>
        <div className="rq-bstack-auth-start-view__content-description">BrowserStack sign-in is disabled.</div>
      </div>
    </div>
  );
};
