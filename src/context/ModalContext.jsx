import { createContext, useContext, useState } from "react";

const ModalContext = createContext();

const ModalProvider = ({ children }) => {
  const [showAddWhiteListCustomerModal, setShowAddWhiteLisCustomerModal] =
    useState(false);

  const [whitelistCustomer, setWhiteListCustomer] = useState({
    product_id: "",
    msisdn: "",
  });

  const openWhiteListCustomerModal = () => {
    setShowAddWhiteLisCustomerModal(true);
  };

  const closeWhiteListCustomerModal = () => {
    setShowAddWhiteLisCustomerModal(false);
  };

  var value = {
    showAddWhiteListCustomerModal,
    whitelistCustomer,
    setWhiteListCustomer,
    openWhiteListCustomerModal,
    closeWhiteListCustomerModal,
  };

  return (
    <ModalContext.Provider value={value}>{children}</ModalContext.Provider>
  );
};

const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModal must be used within an ModalProvider");
  }
  return context;
};

export { ModalProvider, useModal };
