import React, { useEffect, useState } from "react";
import {
  AppBar,
  Checkbox,
  FormControlLabel,
  Toolbar,
  Typography,
} from "@mui/material";
import { useMatch } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

function TopBar({ advancedFeatures, onToggleAdvanced }) {
  const userDetailMatch = useMatch("/users/:userId");
  const userPhotosMatch = useMatch("/photos/:userId/*");
  const commentsMatch = useMatch("/comments/:userId");
  const [user, setUser] = useState(null);

  const match = userDetailMatch || userPhotosMatch || commentsMatch;
  const userId = match ? match.params.userId : null;

  useEffect(() => {
    if (!userId) {
      setUser(null);
      return;
    }
    fetchModel(`/user/${userId}`)
      .then((data) => setUser(data))
      .catch(() => setUser(null));
  }, [userId]);

  let contextText = "";
  if (user) {
    if (userPhotosMatch) {
      contextText = `Photos of ${user.first_name} ${user.last_name}`;
    } else if (commentsMatch) {
      contextText = `Comments of ${user.first_name} ${user.last_name}`;
    } else {
      contextText = `${user.first_name} ${user.last_name}`;
    }
  }

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
        <Typography variant="h5" color="inherit">
          Nghiêm Xuân Hoàng Tùng
        </Typography>
        <FormControlLabel
          control={
            <Checkbox
              checked={advancedFeatures}
              onChange={(event) => onToggleAdvanced(event.target.checked)}
              sx={{ color: "inherit", "&.Mui-checked": { color: "inherit" } }}
            />
          }
          label="Enable Advanced Features"
        />
        <Typography variant="h5" color="inherit">
          {contextText}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
