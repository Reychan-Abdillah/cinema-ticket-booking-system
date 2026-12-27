
import * as memberService from "../services/member.service.js";
import jsend from "../utils/jsend.utils.js";

export const createMember = async (req, res) => {
    const {
        nama_member,
        email,
        telp_member
    } = req.body;

    const id_member = await memberService.createMember({
        nama_member,
        email,
        telp_member
    });

    return jsend.success(res, { id_member }, 201);
};

export const getAllMembers = async (req, res) => {
    const members = await memberService.getAllMembers();

    return jsend.success(res, members);
};

export const getMemberById = async (req, res) => {
    const member = await memberService.getMemberById(
        req.params.id_member
    );

    return jsend.success(res, member);
};

export const updateMember = async (req, res) => {
    const {
        nama_member,
        email,
        telp_member
    } = req.body;

    await memberService.updateMember(req.params.id_member, {
        nama_member,
        email,
        telp_member
    });

    return jsend.success(res, {
        message: "Member berhasil diperbarui"
    });
};

export const deleteMember = async (req, res) => {
    await memberService.deleteMember(req.params.id_member);

    return jsend.success(res, {
        message: "Member berhasil dihapus"
    });
};
