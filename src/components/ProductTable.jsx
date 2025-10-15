import React from "react";
import { Link } from "react-router-dom";
import { Table, TableHead, TableBody, TableRow, TableCell, Button, IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

const ProductTable = ({ products, onDelete }) => {
  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Name</TableCell>
          <TableCell>Price</TableCell>
          <TableCell>Image</TableCell>
          <TableCell>Category</TableCell>
          <TableCell>Status</TableCell>
          <TableCell>CreatedAt</TableCell>
          <TableCell>Actions</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {products.map((p) => (
          <TableRow key={p.uuid}>
            <TableCell>{p.name}</TableCell>
            <TableCell>${p.price}</TableCell>
            <TableCell>
              <img src={`http://localhost:3000/uploads/${p.image_url}`} alt={p.name} width="50" />
            </TableCell>
            <TableCell>{p.category?.name}</TableCell>
            <TableCell>{p.is_active ? "Active" : "Inactive"}</TableCell>
            <TableCell>{new Date(p.created_at).toLocaleDateString()}</TableCell>
            <TableCell>
              <Button component={Link} to={`/edit/${p.uuid}`} variant="outlined" size="small" sx={{ mr: 1 }}>
                Edit
              </Button>
              <IconButton color="error" onClick={() => onDelete(p.uuid)}>
                <DeleteIcon />
              </IconButton>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default ProductTable;
