import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { globalActions } from "store/slices/global/slice";

window.isFirstSyncComplete = false;

/** Local-only: no Firebase DB listeners. */
const DBListeners = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    window.isFirstSyncComplete = true;
    dispatch(globalActions.updateIsRulesListLoading(false));
  }, [dispatch]);

  return null;
};

export default DBListeners;
