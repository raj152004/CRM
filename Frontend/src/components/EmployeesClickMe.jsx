

import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Modal,
  Typography,
  Divider,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import axios from "axios";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 500,
  bgcolor: "background.paper",
  borderRadius: 2,
  boxShadow: 24,
  p: 4,
  maxHeight: "90vh",
  overflowY: "auto",
};

const ListingModal = ({ open, onClose, selectedLead, appendToDescription }) => {
  const [products, setProducts] = useState([]);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    if (!open) return;

    const fetchListings = async () => {
      const token = localStorage.getItem("token");
      const [prodRes, projRes] = await Promise.all([
        axios.get("/api/listings/product", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        axios.get("/api/listings/project", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);
      setProducts(prodRes.data);
      setProjects(projRes.data);
    };

    fetchListings();
  }, [open]);
  {
    console.log(products);
  }

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={style}>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6">
            Available Listings for {selectedLead?.name}
          </Typography>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
          Products
        </Typography>
        {products.map((prod) => (
          <Box
            key={prod._id}
            sx={{ display: "flex", justifyContent: "space-between", py: 1 }}
          >
            <Typography>{prod.name}</Typography>
            <Button onClick={() => appendToDescription(prod.name)}>➕</Button>
          </Box>
        ))}

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
          Projects
        </Typography>
        {projects.map((proj) => (
          <Box
            key={proj._id}
            sx={{ display: "flex", justifyContent: "space-between", py: 1 }}
          >
            <Typography>{proj.name}</Typography>
            <Button onClick={() => appendToDescription(proj.name)}>➕</Button>
          </Box>
        ))}
      </Box>
    </Modal>
  );
};

export default ListingModal;
