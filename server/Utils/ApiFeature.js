class ApiFeature {
  constructor(Find_method, QueryStr) {
    this.Find_method = Find_method;
    this.QueryStr = QueryStr;
  }

  Filter() {
    const filter = { ...this.QueryStr };
    const excludedFields = ["page", "sort", "limit", "fields"];
    excludedFields.forEach((el) => delete filter[el]);

    let queryStr = JSON.stringify(filter);

    queryStr = queryStr.replace(
      /\b(gte|gt|lte|lt)\b/g,
      match => `$${match}`
    );

    this.Find_method = this.Find_method.find(JSON.parse(queryStr));

    return this;
  }

  sort() {
    if (this.QueryStr.sort) {
      const sortBy = this.QueryStr.sort.split(",").join(" ");
      this.Find_method = this.Find_method.sort(sortBy);
    }
    return this;
  }

  paginate() {
    const page = this.QueryStr.page ? parseInt(this.QueryStr.page) : 1;
    const limit = this.QueryStr.limit ? parseInt(this.QueryStr.limit) : 10;
    const skip = (page - 1) * limit;
    this.Find_method = this.Find_method.skip(skip).limit(limit);
    this.page = page;
    this.limit = limit;
    return this;
  }

}

export default ApiFeature;