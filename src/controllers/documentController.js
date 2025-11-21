import Document from "../models/Document.js";

export const uploadDocument = async (req, res) => {
  try {
    const doc = await Document.create({
      applicantId: req.params.applicantId,
      fileName: req.file.filename,
      filePath: req.file.path,
    });

    res.json(doc);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const getDocuments = async (req, res) => {
  try {
    const docs = await Document.find({
      applicantId: req.params.applicantId,
    });

    res.json(docs);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const deleteDocument = async (req, res) => {
  try {
    await Document.findByIdAndDelete(req.params.docId);
    res.json({ msg: "Document deleted" });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};
