function autorizarMisionesHulk(energia,controlEmocinal,lesion) {
    return energia >=50 && controlEmocinal >= 20 && !lesion;
}
module.exports = {autorizarMisionesHulk};