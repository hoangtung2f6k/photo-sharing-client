import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Divider,
  Typography,
} from "@mui/material";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import fetchModel, { BASE_URL } from "../../lib/fetchModelData";
import "./styles.css";

function formatDateTime(dateTime) {
  if (!dateTime) return "";
  const d = new Date(dateTime.replace(" ", "T"));
  return isNaN(d.getTime()) ? dateTime : d.toLocaleString();
}

function PhotoCard({ photo }) {
  return (
    <Card id={photo._id} variant="outlined">
      <CardMedia
        component="img"
        image={`${BASE_URL}/images/${photo.file_name}`}
        alt={photo.file_name}
        sx={{
          maxHeight: 450,
          objectFit: "contain",
          backgroundColor: "#f5f5f5",
        }}
      />
      <CardContent>
        <Typography variant="caption" color="text.secondary">
          {formatDateTime(photo.date_time)}
        </Typography>

        <Divider sx={{ my: 1.5 }} />

        <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 1 }}>
          Comments
        </Typography>

        {photo.comments && photo.comments.length > 0 ? (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
            {photo.comments.map((comment) => (
              <Box
                key={comment._id}
                sx={{
                  p: 1.5,
                  borderRadius: 1,
                  backgroundColor: "#f9f9f9",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 0.5,
                  }}
                >
                  <Typography
                    component={Link}
                    to={`/users/${comment.user._id}`}
                    variant="subtitle2"
                    sx={{
                      textDecoration: "none",
                      color: "primary.main",
                      fontWeight: "bold",
                    }}
                  >
                    {comment.user.first_name} {comment.user.last_name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {formatDateTime(comment.date_time)}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.primary">
                  {comment.comment}
                </Typography>
              </Box>
            ))}
          </Box>
        ) : (
          <Typography variant="body2" color="text.secondary">
            No comments yet.
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}

function UserPhotos({ advancedFeatures }) {
  const { userId, photoId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [photos, setPhotos] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchModel(`/photosOfUser/${userId}`)
      .then((data) => setPhotos(data))
      .catch(() => setPhotos([]));
    fetchModel(`/user/${userId}`)
      .then((data) => setUser(data))
      .catch(() => setUser(null));
  }, [userId]);

  useEffect(() => {
    if (location.hash && photos.length > 0) {
      const element = document.getElementById(location.hash.slice(1));
      if (element) element.scrollIntoView();
    }
  }, [location.hash, photos]);

  useEffect(() => {
    if (advancedFeatures && !photoId && photos.length > 0) {
      navigate(`/photos/${userId}/${photos[0]._id}`, { replace: true });
    }
  }, [advancedFeatures, photoId, photos, userId, navigate]);

  useEffect(() => {
    if (!advancedFeatures && photoId) {
      navigate(`/photos/${userId}`, { replace: true });
    }
  }, [advancedFeatures, photoId, userId, navigate]);

  if (!photos || photos.length === 0) {
    return (
      <Box sx={{ p: 2 }}>
        <Typography variant="h6" color="text.secondary">
          No photos found.
        </Typography>
      </Box>
    );
  }

  const title = user && (
    <Typography variant="h5">
      Photos of {user.first_name} {user.last_name}
    </Typography>
  );

  if (advancedFeatures) {
    const index = photos.findIndex((photo) => photo._id === photoId);
    if (index === -1) {
      return null;
    }
    return (
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2, p: 1 }}>
        {title}
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Button
            variant="contained"
            disabled={index === 0}
            onClick={() =>
              navigate(`/photos/${userId}/${photos[index - 1]._id}`)
            }
          >
            Previous
          </Button>
          <Typography variant="body1" sx={{ alignSelf: "center" }}>
            Photo {index + 1} of {photos.length}
          </Typography>
          <Button
            variant="contained"
            disabled={index === photos.length - 1}
            onClick={() =>
              navigate(`/photos/${userId}/${photos[index + 1]._id}`)
            }
          >
            Next
          </Button>
        </Box>
        <PhotoCard photo={photos[index]} />
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3, p: 1 }}>
      {title}
      {photos.map((photo) => (
        <PhotoCard key={photo._id} photo={photo} />
      ))}
    </Box>
  );
}

export default UserPhotos;
