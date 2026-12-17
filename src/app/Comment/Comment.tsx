"use client";
import { useState } from "react";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import { Box, Typography, useTheme, Modal, Button } from "@mui/material";
import ChatIcon from "@mui/icons-material/Chat";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import LeaveReply from "../component/LeaveReply/LeaveReply";

interface CommentProps {
  name: string;
  date: string;
  text: string;
  likes: number;
  replies: number;
  nested?: boolean;
  id?: string | number;
  postId?: string;
  nestId?: string;
}

const Comment: React.FC<CommentProps> = ({
  name,
  date,
  text,
  likes,
  replies,
  nested = false,
  id,
  postId,
  nestId,
}) => {
  const theme = useTheme();
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const [isLiked, setIsLiked] = useState<boolean>(true);
  const [success, setSuccess] = useState<boolean>(false);

  const handleLikeToggle = async () => {
    const formData = {
      id: nestId ?? postId,
      like: isLiked,
    };

    try {
      const res = await fetch("/api/commentLike", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setSuccess(true);
      } else {
        setSuccess(false);
      }
    } catch (error) {
      setSuccess(false);
    }
    setIsLiked((prev) => !prev);
  };

  return (
    <Box
      sx={{
        backgroundColor: theme.customColors.replay,
        color: theme.customColors.text,
        borderInlineStart: nested ? `1px solid ${theme.customColors.third}` : 0,
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "center",
          marginInlineStart: "5px",
        }}
      >
        <AccountCircleOutlinedIcon />
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            fontSize: ["7px", "15px"],
            mx: 1,
            color: theme.customColors.text,
            lineHeight: "27px",
          }}
        >
          {name}
        </Typography>
        <Typography
          variant="h4"
          sx={{
            fontSize: ["6px", "14px"],
            color: theme.customColors.text,
            fontWeight: 300,
            mx: 1,
            lineHeight: "27px",
          }}
        >
          {date}
        </Typography>
        <ThumbUpIcon
          onClick={handleLikeToggle}
          sx={{
            color: !isLiked
              ? theme.customColors.primary
              : theme.customColors.third,
            cursor: "pointer",
          }}
          fontSize="small"
        />
        <Typography
          variant="h3"
          onClick={handleLikeToggle}
          sx={{
            fontSize: ["7px", "15px"],
            padding: "0 5px",
            color: !isLiked
              ? theme.customColors.primary
              : theme.customColors.third,
            fontWeight: 300,
            cursor: "pointer",
          }}
        >
          {likes}
        </Typography>
        {!nested && (
          <>
            <ChatIcon
              sx={{
                color: theme.customColors.third,
                cursor: replies === 0 ? "pointer" : "default",
              }}
              fontSize="small"
              onClick={replies === 0 ? handleOpenModal : undefined}
            />
            <Typography
              variant="h3"
              sx={{
                fontSize: ["7px", "15px"],
                padding: "0 5px",
                color: theme.customColors.third,
                fontWeight: 300,
                cursor: replies === 0 ? "pointer" : "default",
              }}
              onClick={replies === 0 ? handleOpenModal : undefined}
            >
              {replies}
            </Typography>
          </>
        )}
      </Box>
      <Typography
        variant="h2"
        sx={{
          fontSize: ["6px", "15px"],
          fontWeight: 400,
          color: theme.customColors.text,
          p: 1,
          mb: 2,
        }}
      >
        {text}
      </Typography>

      <Modal
        open={isModalOpen}
        onClose={handleCloseModal}
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            bgcolor: "rgba(0,0,0,0.9)",
            boxShadow: 24,
            p: 4,
            borderRadius: 2,
            height: "720px",
            overflow: "auto",
            border: `1px solid ${theme.palette.secondary.main}`,
          }}
        >
          {postId && (
            <LeaveReply
              postId={postId}
              id={id}
              handleCloseModal={handleCloseModal}
            />
          )}
        </Box>
      </Modal>
    </Box>
  );
};

export default Comment;
