import Form from '../models/Forma.js';

export const createForm = async (req, res) => {
  const { title, description, questions } = req.body;
  const form = await Form.create({ title, description, questions, user: req.userId });
  res.json(form);
};

export const getMyForms = async (req, res) => {
  const forms = await Form.find({ user: req.userId });
  res.json(forms);
};

export const getFormById = async (req, res) => {
  const form = await Form.findById(req.params.id);
  if (!form) return res.status(404).json({ message: 'Form not found' });
  res.json(form);
};

export const updateForm = async (req, res) => {
    const { id } = req.params;
    const form = await Form.findOneAndUpdate(
      { _id: id, user: req.userId },
      req.body,
      { new: true }
    );
    if (!form) return res.status(404).json({ message: 'Form not found or unauthorized' });
    res.json(form);
  };
  
  export const toggleResponses = async (req, res) => {
    const { id } = req.params;
    const form = await Form.findOne({ _id: id, user: req.userId });
    if (!form) return res.status(404).json({ message: 'Form not found or unauthorized' });
  
    form.acceptingResponses = !form.acceptingResponses;
    await form.save();
    res.json({ message: `Responses are now ${form.acceptingResponses ? 'enabled' : 'disabled'}` });
  };
  