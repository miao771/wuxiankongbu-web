var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/rot-js/dist/rot.js
var require_rot = __commonJS({
  "node_modules/rot-js/dist/rot.js"(exports, module) {
    function _assertThisInitialized(self2) {
      if (self2 === void 0) {
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      }
      return self2;
    }
    function _createForOfIteratorHelperLoose(o, allowArrayLike) {
      var it2 = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"];
      if (it2) return (it2 = it2.call(o)).next.bind(it2);
      if (Array.isArray(o) || (it2 = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") {
        if (it2) o = it2;
        var i = 0;
        return function() {
          if (i >= o.length) return { done: true };
          return { done: false, value: o[i++] };
        };
      }
      throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    function _unsupportedIterableToArray(o, minLen) {
      if (!o) return;
      if (typeof o === "string") return _arrayLikeToArray(o, minLen);
      var n = Object.prototype.toString.call(o).slice(8, -1);
      if (n === "Object" && o.constructor) n = o.constructor.name;
      if (n === "Map" || n === "Set") return Array.from(o);
      if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen);
    }
    function _arrayLikeToArray(arr, len) {
      if (len == null || len > arr.length) len = arr.length;
      for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i];
      return arr2;
    }
    function _inheritsLoose(subClass, superClass) {
      subClass.prototype = Object.create(superClass.prototype);
      subClass.prototype.constructor = subClass;
      _setPrototypeOf(subClass, superClass);
    }
    function _setPrototypeOf(o, p2) {
      _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf2(o2, p3) {
        o2.__proto__ = p3;
        return o2;
      };
      return _setPrototypeOf(o, p2);
    }
    (function(global, factory) {
      typeof exports === "object" && typeof module !== "undefined" ? factory(exports) : typeof define === "function" && define.amd ? define(["exports"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, factory(global.ROT = {}));
    })(exports, function(exports2) {
      "use strict";
      var FRAC = 23283064365386963e-26;
      var RNG = /* @__PURE__ */ function() {
        function RNG2() {
          this._seed = 0;
          this._s0 = 0;
          this._s1 = 0;
          this._s2 = 0;
          this._c = 0;
        }
        var _proto = RNG2.prototype;
        _proto.getSeed = function getSeed() {
          return this._seed;
        };
        _proto.setSeed = function setSeed(seed) {
          seed = seed < 1 ? 1 / seed : seed;
          this._seed = seed;
          this._s0 = (seed >>> 0) * FRAC;
          seed = seed * 69069 + 1 >>> 0;
          this._s1 = seed * FRAC;
          seed = seed * 69069 + 1 >>> 0;
          this._s2 = seed * FRAC;
          this._c = 1;
          return this;
        };
        _proto.getUniform = function getUniform() {
          var t = 2091639 * this._s0 + this._c * FRAC;
          this._s0 = this._s1;
          this._s1 = this._s2;
          this._c = t | 0;
          this._s2 = t - this._c;
          return this._s2;
        };
        _proto.getUniformInt = function getUniformInt(lowerBound, upperBound) {
          var max = Math.max(lowerBound, upperBound);
          var min = Math.min(lowerBound, upperBound);
          return Math.floor(this.getUniform() * (max - min + 1)) + min;
        };
        _proto.getNormal = function getNormal(mean, stddev) {
          if (mean === void 0) {
            mean = 0;
          }
          if (stddev === void 0) {
            stddev = 1;
          }
          var u, v, r;
          do {
            u = 2 * this.getUniform() - 1;
            v = 2 * this.getUniform() - 1;
            r = u * u + v * v;
          } while (r > 1 || r == 0);
          var gauss = u * Math.sqrt(-2 * Math.log(r) / r);
          return mean + gauss * stddev;
        };
        _proto.getPercentage = function getPercentage() {
          return 1 + Math.floor(this.getUniform() * 100);
        };
        _proto.getItem = function getItem(array) {
          if (!array.length) {
            return null;
          }
          return array[Math.floor(this.getUniform() * array.length)];
        };
        _proto.shuffle = function shuffle(array) {
          var result = [];
          var clone = array.slice();
          while (clone.length) {
            var _index = clone.indexOf(this.getItem(clone));
            result.push(clone.splice(_index, 1)[0]);
          }
          return result;
        };
        _proto.getWeightedValue = function getWeightedValue(data) {
          var total = 0;
          for (var _id in data) {
            total += data[_id];
          }
          var random = this.getUniform() * total;
          var id, part = 0;
          for (id in data) {
            part += data[id];
            if (random < part) {
              return id;
            }
          }
          return id;
        };
        _proto.getState = function getState() {
          return [this._s0, this._s1, this._s2, this._c];
        };
        _proto.setState = function setState(state) {
          this._s0 = state[0];
          this._s1 = state[1];
          this._s2 = state[2];
          this._c = state[3];
          return this;
        };
        _proto.clone = function clone() {
          var clone2 = new RNG2();
          return clone2.setState(this.getState());
        };
        return RNG2;
      }();
      var RNG$1 = new RNG().setSeed(Date.now());
      var Backend = /* @__PURE__ */ function() {
        function Backend2() {
        }
        var _proto2 = Backend2.prototype;
        _proto2.getContainer = function getContainer() {
          return null;
        };
        _proto2.setOptions = function setOptions(options) {
          this._options = options;
        };
        return Backend2;
      }();
      var Canvas = /* @__PURE__ */ function(_Backend) {
        _inheritsLoose(Canvas2, _Backend);
        function Canvas2() {
          var _this;
          _this = _Backend.call(this) || this;
          _this._ctx = document.createElement("canvas").getContext("2d");
          return _this;
        }
        var _proto3 = Canvas2.prototype;
        _proto3.schedule = function schedule(cb) {
          requestAnimationFrame(cb);
        };
        _proto3.getContainer = function getContainer() {
          return this._ctx.canvas;
        };
        _proto3.setOptions = function setOptions(opts) {
          _Backend.prototype.setOptions.call(this, opts);
          var style = opts.fontStyle ? opts.fontStyle + " " : "";
          var font = style + " " + opts.fontSize + "px " + opts.fontFamily;
          this._ctx.font = font;
          this._updateSize();
          this._ctx.font = font;
          this._ctx.textAlign = "center";
          this._ctx.textBaseline = "middle";
        };
        _proto3.clear = function clear() {
          var oldComposite = this._ctx.globalCompositeOperation;
          this._ctx.globalCompositeOperation = "copy";
          this._ctx.fillStyle = this._options.bg;
          this._ctx.fillRect(0, 0, this._ctx.canvas.width, this._ctx.canvas.height);
          this._ctx.globalCompositeOperation = oldComposite;
        };
        _proto3.eventToPosition = function eventToPosition(x2, y) {
          var canvas = this._ctx.canvas;
          var rect = canvas.getBoundingClientRect();
          x2 -= rect.left;
          y -= rect.top;
          x2 *= canvas.width / rect.width;
          y *= canvas.height / rect.height;
          if (x2 < 0 || y < 0 || x2 >= canvas.width || y >= canvas.height) {
            return [-1, -1];
          }
          return this._normalizedEventToPosition(x2, y);
        };
        return Canvas2;
      }(Backend);
      function mod(x2, n) {
        return (x2 % n + n) % n;
      }
      function clamp(val, min, max) {
        if (min === void 0) {
          min = 0;
        }
        if (max === void 0) {
          max = 1;
        }
        if (val < min) return min;
        if (val > max) return max;
        return val;
      }
      function capitalize(string) {
        return string.charAt(0).toUpperCase() + string.substring(1);
      }
      function format(template) {
        for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
          args[_key - 1] = arguments[_key];
        }
        var map = format.map;
        var replacer = function replacer2(match, group1, group2, index2) {
          if (template.charAt(index2 - 1) == "%") {
            return match.substring(1);
          }
          if (!args.length) {
            return match;
          }
          var obj = args[0];
          var group = group1 || group2;
          var parts = group.split(",");
          var name = parts.shift() || "";
          var method = map[name.toLowerCase()];
          if (!method) {
            return match;
          }
          obj = args.shift();
          var replaced = obj[method].apply(obj, parts);
          var first = name.charAt(0);
          if (first != first.toLowerCase()) {
            replaced = capitalize(replaced);
          }
          return replaced;
        };
        return template.replace(/%(?:([a-z]+)|(?:{([^}]+)}))/gi, replacer);
      }
      format.map = {
        "s": "toString"
      };
      var util = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        mod,
        clamp,
        capitalize,
        format
      });
      var Hex2 = /* @__PURE__ */ function(_Canvas) {
        _inheritsLoose(Hex3, _Canvas);
        function Hex3() {
          var _this2;
          _this2 = _Canvas.call(this) || this;
          _this2._spacingX = 0;
          _this2._spacingY = 0;
          _this2._hexSize = 0;
          return _this2;
        }
        var _proto4 = Hex3.prototype;
        _proto4.draw = function draw(data, clearBefore) {
          var x2 = data[0], y = data[1], ch = data[2], fg = data[3], bg = data[4];
          var px = [(x2 + 1) * this._spacingX, y * this._spacingY + this._hexSize];
          if (this._options.transpose) {
            px.reverse();
          }
          if (clearBefore) {
            this._ctx.fillStyle = bg;
            this._fill(px[0], px[1]);
          }
          if (!ch) {
            return;
          }
          this._ctx.fillStyle = fg;
          var chars = [].concat(ch);
          for (var i = 0; i < chars.length; i++) {
            this._ctx.fillText(chars[i], px[0], Math.ceil(px[1]));
          }
        };
        _proto4.computeSize = function computeSize(availWidth, availHeight) {
          if (this._options.transpose) {
            availWidth += availHeight;
            availHeight = availWidth - availHeight;
            availWidth -= availHeight;
          }
          var width = Math.floor(availWidth / this._spacingX) - 1;
          var height = Math.floor((availHeight - 2 * this._hexSize) / this._spacingY + 1);
          return [width, height];
        };
        _proto4.computeFontSize = function computeFontSize(availWidth, availHeight) {
          if (this._options.transpose) {
            availWidth += availHeight;
            availHeight = availWidth - availHeight;
            availWidth -= availHeight;
          }
          var hexSizeWidth = 2 * availWidth / ((this._options.width + 1) * Math.sqrt(3)) - 1;
          var hexSizeHeight = availHeight / (2 + 1.5 * (this._options.height - 1));
          var hexSize = Math.min(hexSizeWidth, hexSizeHeight);
          var oldFont = this._ctx.font;
          this._ctx.font = "100px " + this._options.fontFamily;
          var width = Math.ceil(this._ctx.measureText("W").width);
          this._ctx.font = oldFont;
          var ratio = width / 100;
          hexSize = Math.floor(hexSize) + 1;
          var fontSize = 2 * hexSize / (this._options.spacing * (1 + ratio / Math.sqrt(3)));
          return Math.ceil(fontSize) - 1;
        };
        _proto4._normalizedEventToPosition = function _normalizedEventToPosition(x2, y) {
          var nodeSize;
          if (this._options.transpose) {
            x2 += y;
            y = x2 - y;
            x2 -= y;
            nodeSize = this._ctx.canvas.width;
          } else {
            nodeSize = this._ctx.canvas.height;
          }
          var size = nodeSize / this._options.height;
          y = Math.floor(y / size);
          if (mod(y, 2)) {
            x2 -= this._spacingX;
            x2 = 1 + 2 * Math.floor(x2 / (2 * this._spacingX));
          } else {
            x2 = 2 * Math.floor(x2 / (2 * this._spacingX));
          }
          return [x2, y];
        };
        _proto4._fill = function _fill(cx, cy) {
          var a2 = this._hexSize;
          var b = this._options.border;
          var ctx = this._ctx;
          ctx.beginPath();
          if (this._options.transpose) {
            ctx.moveTo(cx - a2 + b, cy);
            ctx.lineTo(cx - a2 / 2 + b, cy + this._spacingX - b);
            ctx.lineTo(cx + a2 / 2 - b, cy + this._spacingX - b);
            ctx.lineTo(cx + a2 - b, cy);
            ctx.lineTo(cx + a2 / 2 - b, cy - this._spacingX + b);
            ctx.lineTo(cx - a2 / 2 + b, cy - this._spacingX + b);
            ctx.lineTo(cx - a2 + b, cy);
          } else {
            ctx.moveTo(cx, cy - a2 + b);
            ctx.lineTo(cx + this._spacingX - b, cy - a2 / 2 + b);
            ctx.lineTo(cx + this._spacingX - b, cy + a2 / 2 - b);
            ctx.lineTo(cx, cy + a2 - b);
            ctx.lineTo(cx - this._spacingX + b, cy + a2 / 2 - b);
            ctx.lineTo(cx - this._spacingX + b, cy - a2 / 2 + b);
            ctx.lineTo(cx, cy - a2 + b);
          }
          ctx.fill();
        };
        _proto4._updateSize = function _updateSize() {
          var opts = this._options;
          var charWidth = Math.ceil(this._ctx.measureText("W").width);
          this._hexSize = Math.floor(opts.spacing * (opts.fontSize + charWidth / Math.sqrt(3)) / 2);
          this._spacingX = this._hexSize * Math.sqrt(3) / 2;
          this._spacingY = this._hexSize * 1.5;
          var xprop;
          var yprop;
          if (opts.transpose) {
            xprop = "height";
            yprop = "width";
          } else {
            xprop = "width";
            yprop = "height";
          }
          this._ctx.canvas[xprop] = Math.ceil((opts.width + 1) * this._spacingX);
          this._ctx.canvas[yprop] = Math.ceil((opts.height - 1) * this._spacingY + 2 * this._hexSize);
        };
        return Hex3;
      }(Canvas);
      var Rect = /* @__PURE__ */ function(_Canvas2) {
        _inheritsLoose(Rect2, _Canvas2);
        function Rect2() {
          var _this3;
          _this3 = _Canvas2.call(this) || this;
          _this3._spacingX = 0;
          _this3._spacingY = 0;
          _this3._canvasCache = {};
          return _this3;
        }
        var _proto5 = Rect2.prototype;
        _proto5.setOptions = function setOptions(options) {
          _Canvas2.prototype.setOptions.call(this, options);
          this._canvasCache = {};
        };
        _proto5.draw = function draw(data, clearBefore) {
          if (Rect2.cache) {
            this._drawWithCache(data);
          } else {
            this._drawNoCache(data, clearBefore);
          }
        };
        _proto5._drawWithCache = function _drawWithCache(data) {
          var x2 = data[0], y = data[1], ch = data[2], fg = data[3], bg = data[4];
          var hash = "" + ch + fg + bg;
          var canvas;
          if (hash in this._canvasCache) {
            canvas = this._canvasCache[hash];
          } else {
            var b = this._options.border;
            canvas = document.createElement("canvas");
            var ctx = canvas.getContext("2d");
            canvas.width = this._spacingX;
            canvas.height = this._spacingY;
            ctx.fillStyle = bg;
            ctx.fillRect(b, b, canvas.width - b, canvas.height - b);
            if (ch) {
              ctx.fillStyle = fg;
              ctx.font = this._ctx.font;
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              var chars = [].concat(ch);
              for (var i = 0; i < chars.length; i++) {
                ctx.fillText(chars[i], this._spacingX / 2, Math.ceil(this._spacingY / 2));
              }
            }
            this._canvasCache[hash] = canvas;
          }
          this._ctx.drawImage(canvas, x2 * this._spacingX, y * this._spacingY);
        };
        _proto5._drawNoCache = function _drawNoCache(data, clearBefore) {
          var x2 = data[0], y = data[1], ch = data[2], fg = data[3], bg = data[4];
          if (clearBefore) {
            var b = this._options.border;
            this._ctx.fillStyle = bg;
            this._ctx.fillRect(x2 * this._spacingX + b, y * this._spacingY + b, this._spacingX - b, this._spacingY - b);
          }
          if (!ch) {
            return;
          }
          this._ctx.fillStyle = fg;
          var chars = [].concat(ch);
          for (var i = 0; i < chars.length; i++) {
            this._ctx.fillText(chars[i], (x2 + 0.5) * this._spacingX, Math.ceil((y + 0.5) * this._spacingY));
          }
        };
        _proto5.computeSize = function computeSize(availWidth, availHeight) {
          var width = Math.floor(availWidth / this._spacingX);
          var height = Math.floor(availHeight / this._spacingY);
          return [width, height];
        };
        _proto5.computeFontSize = function computeFontSize(availWidth, availHeight) {
          var boxWidth = Math.floor(availWidth / this._options.width);
          var boxHeight = Math.floor(availHeight / this._options.height);
          var oldFont = this._ctx.font;
          this._ctx.font = "100px " + this._options.fontFamily;
          var width = Math.ceil(this._ctx.measureText("W").width);
          this._ctx.font = oldFont;
          var ratio = width / 100;
          var widthFraction = ratio * boxHeight / boxWidth;
          if (widthFraction > 1) {
            boxHeight = Math.floor(boxHeight / widthFraction);
          }
          return Math.floor(boxHeight / this._options.spacing);
        };
        _proto5._normalizedEventToPosition = function _normalizedEventToPosition(x2, y) {
          return [Math.floor(x2 / this._spacingX), Math.floor(y / this._spacingY)];
        };
        _proto5._updateSize = function _updateSize() {
          var opts = this._options;
          var charWidth = Math.ceil(this._ctx.measureText("W").width);
          this._spacingX = Math.ceil(opts.spacing * charWidth);
          this._spacingY = Math.ceil(opts.spacing * opts.fontSize);
          if (opts.forceSquareRatio) {
            this._spacingX = this._spacingY = Math.max(this._spacingX, this._spacingY);
          }
          this._ctx.canvas.width = opts.width * this._spacingX;
          this._ctx.canvas.height = opts.height * this._spacingY;
        };
        return Rect2;
      }(Canvas);
      Rect.cache = false;
      var Tile = /* @__PURE__ */ function(_Canvas3) {
        _inheritsLoose(Tile2, _Canvas3);
        function Tile2() {
          var _this4;
          _this4 = _Canvas3.call(this) || this;
          _this4._colorCanvas = document.createElement("canvas");
          return _this4;
        }
        var _proto6 = Tile2.prototype;
        _proto6.draw = function draw(data, clearBefore) {
          var x2 = data[0], y = data[1], ch = data[2], fg = data[3], bg = data[4];
          var tileWidth = this._options.tileWidth;
          var tileHeight = this._options.tileHeight;
          if (clearBefore) {
            if (this._options.tileColorize) {
              this._ctx.clearRect(x2 * tileWidth, y * tileHeight, tileWidth, tileHeight);
            } else {
              this._ctx.fillStyle = bg;
              this._ctx.fillRect(x2 * tileWidth, y * tileHeight, tileWidth, tileHeight);
            }
          }
          if (!ch) {
            return;
          }
          var chars = [].concat(ch);
          var fgs = [].concat(fg);
          var bgs = [].concat(bg);
          for (var i = 0; i < chars.length; i++) {
            var tile = this._options.tileMap[chars[i]];
            if (!tile) {
              throw new Error('Char "' + chars[i] + '" not found in tileMap');
            }
            if (this._options.tileColorize) {
              var canvas = this._colorCanvas;
              var context = canvas.getContext("2d");
              context.globalCompositeOperation = "source-over";
              context.clearRect(0, 0, tileWidth, tileHeight);
              var _fg = fgs[i];
              var _bg = bgs[i];
              context.drawImage(this._options.tileSet, tile[0], tile[1], tileWidth, tileHeight, 0, 0, tileWidth, tileHeight);
              if (_fg != "transparent") {
                context.fillStyle = _fg;
                context.globalCompositeOperation = "source-atop";
                context.fillRect(0, 0, tileWidth, tileHeight);
              }
              if (_bg != "transparent") {
                context.fillStyle = _bg;
                context.globalCompositeOperation = "destination-over";
                context.fillRect(0, 0, tileWidth, tileHeight);
              }
              this._ctx.drawImage(canvas, x2 * tileWidth, y * tileHeight, tileWidth, tileHeight);
            } else {
              this._ctx.drawImage(this._options.tileSet, tile[0], tile[1], tileWidth, tileHeight, x2 * tileWidth, y * tileHeight, tileWidth, tileHeight);
            }
          }
        };
        _proto6.computeSize = function computeSize(availWidth, availHeight) {
          var width = Math.floor(availWidth / this._options.tileWidth);
          var height = Math.floor(availHeight / this._options.tileHeight);
          return [width, height];
        };
        _proto6.computeFontSize = function computeFontSize() {
          throw new Error("Tile backend does not understand font size");
        };
        _proto6._normalizedEventToPosition = function _normalizedEventToPosition(x2, y) {
          return [Math.floor(x2 / this._options.tileWidth), Math.floor(y / this._options.tileHeight)];
        };
        _proto6._updateSize = function _updateSize() {
          var opts = this._options;
          this._ctx.canvas.width = opts.width * opts.tileWidth;
          this._ctx.canvas.height = opts.height * opts.tileHeight;
          this._colorCanvas.width = opts.tileWidth;
          this._colorCanvas.height = opts.tileHeight;
        };
        return Tile2;
      }(Canvas);
      function fromString(str) {
        var cached, r;
        if (str in CACHE) {
          cached = CACHE[str];
        } else {
          if (str.charAt(0) == "#") {
            var matched = str.match(/[0-9a-f]/gi) || [];
            var values = matched.map(function(x2) {
              return parseInt(x2, 16);
            });
            if (values.length == 3) {
              cached = values.map(function(x2) {
                return x2 * 17;
              });
            } else {
              for (var i = 0; i < 3; i++) {
                values[i + 1] += 16 * values[i];
                values.splice(i, 1);
              }
              cached = values;
            }
          } else if (r = str.match(/rgb\(([0-9, ]+)\)/i)) {
            cached = r[1].split(/\s*,\s*/).map(function(x2) {
              return parseInt(x2);
            });
          } else {
            cached = [0, 0, 0];
          }
          CACHE[str] = cached;
        }
        return cached.slice();
      }
      function add(color1) {
        var result = color1.slice();
        for (var _len2 = arguments.length, colors = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
          colors[_key2 - 1] = arguments[_key2];
        }
        for (var i = 0; i < 3; i++) {
          for (var j2 = 0; j2 < colors.length; j2++) {
            result[i] += colors[j2][i];
          }
        }
        return result;
      }
      function add_(color1) {
        for (var _len3 = arguments.length, colors = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) {
          colors[_key3 - 1] = arguments[_key3];
        }
        for (var i = 0; i < 3; i++) {
          for (var j2 = 0; j2 < colors.length; j2++) {
            color1[i] += colors[j2][i];
          }
        }
        return color1;
      }
      function multiply(color1) {
        var result = color1.slice();
        for (var _len4 = arguments.length, colors = new Array(_len4 > 1 ? _len4 - 1 : 0), _key4 = 1; _key4 < _len4; _key4++) {
          colors[_key4 - 1] = arguments[_key4];
        }
        for (var i = 0; i < 3; i++) {
          for (var j2 = 0; j2 < colors.length; j2++) {
            result[i] *= colors[j2][i] / 255;
          }
          result[i] = Math.round(result[i]);
        }
        return result;
      }
      function multiply_(color1) {
        for (var _len5 = arguments.length, colors = new Array(_len5 > 1 ? _len5 - 1 : 0), _key5 = 1; _key5 < _len5; _key5++) {
          colors[_key5 - 1] = arguments[_key5];
        }
        for (var i = 0; i < 3; i++) {
          for (var j2 = 0; j2 < colors.length; j2++) {
            color1[i] *= colors[j2][i] / 255;
          }
          color1[i] = Math.round(color1[i]);
        }
        return color1;
      }
      function interpolate(color1, color2, factor) {
        if (factor === void 0) {
          factor = 0.5;
        }
        var result = color1.slice();
        for (var i = 0; i < 3; i++) {
          result[i] = Math.round(result[i] + factor * (color2[i] - color1[i]));
        }
        return result;
      }
      var lerp = interpolate;
      function interpolateHSL(color1, color2, factor) {
        if (factor === void 0) {
          factor = 0.5;
        }
        var hsl1 = rgb2hsl(color1);
        var hsl2 = rgb2hsl(color2);
        for (var i = 0; i < 3; i++) {
          hsl1[i] += factor * (hsl2[i] - hsl1[i]);
        }
        return hsl2rgb(hsl1);
      }
      var lerpHSL = interpolateHSL;
      function randomize(color2, diff) {
        if (!(diff instanceof Array)) {
          diff = Math.round(RNG$1.getNormal(0, diff));
        }
        var result = color2.slice();
        for (var i = 0; i < 3; i++) {
          result[i] += diff instanceof Array ? Math.round(RNG$1.getNormal(0, diff[i])) : diff;
        }
        return result;
      }
      function rgb2hsl(color2) {
        var r = color2[0] / 255;
        var g = color2[1] / 255;
        var b = color2[2] / 255;
        var max = Math.max(r, g, b), min = Math.min(r, g, b);
        var h = 0, s, l2 = (max + min) / 2;
        if (max == min) {
          s = 0;
        } else {
          var d = max - min;
          s = l2 > 0.5 ? d / (2 - max - min) : d / (max + min);
          switch (max) {
            case r:
              h = (g - b) / d + (g < b ? 6 : 0);
              break;
            case g:
              h = (b - r) / d + 2;
              break;
            case b:
              h = (r - g) / d + 4;
              break;
          }
          h /= 6;
        }
        return [h, s, l2];
      }
      function hue2rgb(p2, q, t) {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        if (t < 1 / 6) return p2 + (q - p2) * 6 * t;
        if (t < 1 / 2) return q;
        if (t < 2 / 3) return p2 + (q - p2) * (2 / 3 - t) * 6;
        return p2;
      }
      function hsl2rgb(color2) {
        var l2 = color2[2];
        if (color2[1] == 0) {
          l2 = Math.round(l2 * 255);
          return [l2, l2, l2];
        } else {
          var s = color2[1];
          var q = l2 < 0.5 ? l2 * (1 + s) : l2 + s - l2 * s;
          var p2 = 2 * l2 - q;
          var r = hue2rgb(p2, q, color2[0] + 1 / 3);
          var g = hue2rgb(p2, q, color2[0]);
          var b = hue2rgb(p2, q, color2[0] - 1 / 3);
          return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
        }
      }
      function toRGB(color2) {
        var clamped = color2.map(function(x2) {
          return clamp(x2, 0, 255);
        });
        return "rgb(" + clamped.join(",") + ")";
      }
      function toHex(color2) {
        var clamped = color2.map(function(x2) {
          return clamp(x2, 0, 255).toString(16).padStart(2, "0");
        });
        return "#" + clamped.join("");
      }
      var CACHE = {
        "black": [0, 0, 0],
        "navy": [0, 0, 128],
        "darkblue": [0, 0, 139],
        "mediumblue": [0, 0, 205],
        "blue": [0, 0, 255],
        "darkgreen": [0, 100, 0],
        "green": [0, 128, 0],
        "teal": [0, 128, 128],
        "darkcyan": [0, 139, 139],
        "deepskyblue": [0, 191, 255],
        "darkturquoise": [0, 206, 209],
        "mediumspringgreen": [0, 250, 154],
        "lime": [0, 255, 0],
        "springgreen": [0, 255, 127],
        "aqua": [0, 255, 255],
        "cyan": [0, 255, 255],
        "midnightblue": [25, 25, 112],
        "dodgerblue": [30, 144, 255],
        "forestgreen": [34, 139, 34],
        "seagreen": [46, 139, 87],
        "darkslategray": [47, 79, 79],
        "darkslategrey": [47, 79, 79],
        "limegreen": [50, 205, 50],
        "mediumseagreen": [60, 179, 113],
        "turquoise": [64, 224, 208],
        "royalblue": [65, 105, 225],
        "steelblue": [70, 130, 180],
        "darkslateblue": [72, 61, 139],
        "mediumturquoise": [72, 209, 204],
        "indigo": [75, 0, 130],
        "darkolivegreen": [85, 107, 47],
        "cadetblue": [95, 158, 160],
        "cornflowerblue": [100, 149, 237],
        "mediumaquamarine": [102, 205, 170],
        "dimgray": [105, 105, 105],
        "dimgrey": [105, 105, 105],
        "slateblue": [106, 90, 205],
        "olivedrab": [107, 142, 35],
        "slategray": [112, 128, 144],
        "slategrey": [112, 128, 144],
        "lightslategray": [119, 136, 153],
        "lightslategrey": [119, 136, 153],
        "mediumslateblue": [123, 104, 238],
        "lawngreen": [124, 252, 0],
        "chartreuse": [127, 255, 0],
        "aquamarine": [127, 255, 212],
        "maroon": [128, 0, 0],
        "purple": [128, 0, 128],
        "olive": [128, 128, 0],
        "gray": [128, 128, 128],
        "grey": [128, 128, 128],
        "skyblue": [135, 206, 235],
        "lightskyblue": [135, 206, 250],
        "blueviolet": [138, 43, 226],
        "darkred": [139, 0, 0],
        "darkmagenta": [139, 0, 139],
        "saddlebrown": [139, 69, 19],
        "darkseagreen": [143, 188, 143],
        "lightgreen": [144, 238, 144],
        "mediumpurple": [147, 112, 216],
        "darkviolet": [148, 0, 211],
        "palegreen": [152, 251, 152],
        "darkorchid": [153, 50, 204],
        "yellowgreen": [154, 205, 50],
        "sienna": [160, 82, 45],
        "brown": [165, 42, 42],
        "darkgray": [169, 169, 169],
        "darkgrey": [169, 169, 169],
        "lightblue": [173, 216, 230],
        "greenyellow": [173, 255, 47],
        "paleturquoise": [175, 238, 238],
        "lightsteelblue": [176, 196, 222],
        "powderblue": [176, 224, 230],
        "firebrick": [178, 34, 34],
        "darkgoldenrod": [184, 134, 11],
        "mediumorchid": [186, 85, 211],
        "rosybrown": [188, 143, 143],
        "darkkhaki": [189, 183, 107],
        "silver": [192, 192, 192],
        "mediumvioletred": [199, 21, 133],
        "indianred": [205, 92, 92],
        "peru": [205, 133, 63],
        "chocolate": [210, 105, 30],
        "tan": [210, 180, 140],
        "lightgray": [211, 211, 211],
        "lightgrey": [211, 211, 211],
        "palevioletred": [216, 112, 147],
        "thistle": [216, 191, 216],
        "orchid": [218, 112, 214],
        "goldenrod": [218, 165, 32],
        "crimson": [220, 20, 60],
        "gainsboro": [220, 220, 220],
        "plum": [221, 160, 221],
        "burlywood": [222, 184, 135],
        "lightcyan": [224, 255, 255],
        "lavender": [230, 230, 250],
        "darksalmon": [233, 150, 122],
        "violet": [238, 130, 238],
        "palegoldenrod": [238, 232, 170],
        "lightcoral": [240, 128, 128],
        "khaki": [240, 230, 140],
        "aliceblue": [240, 248, 255],
        "honeydew": [240, 255, 240],
        "azure": [240, 255, 255],
        "sandybrown": [244, 164, 96],
        "wheat": [245, 222, 179],
        "beige": [245, 245, 220],
        "whitesmoke": [245, 245, 245],
        "mintcream": [245, 255, 250],
        "ghostwhite": [248, 248, 255],
        "salmon": [250, 128, 114],
        "antiquewhite": [250, 235, 215],
        "linen": [250, 240, 230],
        "lightgoldenrodyellow": [250, 250, 210],
        "oldlace": [253, 245, 230],
        "red": [255, 0, 0],
        "fuchsia": [255, 0, 255],
        "magenta": [255, 0, 255],
        "deeppink": [255, 20, 147],
        "orangered": [255, 69, 0],
        "tomato": [255, 99, 71],
        "hotpink": [255, 105, 180],
        "coral": [255, 127, 80],
        "darkorange": [255, 140, 0],
        "lightsalmon": [255, 160, 122],
        "orange": [255, 165, 0],
        "lightpink": [255, 182, 193],
        "pink": [255, 192, 203],
        "gold": [255, 215, 0],
        "peachpuff": [255, 218, 185],
        "navajowhite": [255, 222, 173],
        "moccasin": [255, 228, 181],
        "bisque": [255, 228, 196],
        "mistyrose": [255, 228, 225],
        "blanchedalmond": [255, 235, 205],
        "papayawhip": [255, 239, 213],
        "lavenderblush": [255, 240, 245],
        "seashell": [255, 245, 238],
        "cornsilk": [255, 248, 220],
        "lemonchiffon": [255, 250, 205],
        "floralwhite": [255, 250, 240],
        "snow": [255, 250, 250],
        "yellow": [255, 255, 0],
        "lightyellow": [255, 255, 224],
        "ivory": [255, 255, 240],
        "white": [255, 255, 255]
      };
      var color = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        fromString,
        add,
        add_,
        multiply,
        multiply_,
        interpolate,
        lerp,
        interpolateHSL,
        lerpHSL,
        randomize,
        rgb2hsl,
        hsl2rgb,
        toRGB,
        toHex
      });
      var TileGL = /* @__PURE__ */ function(_Backend2) {
        _inheritsLoose(TileGL2, _Backend2);
        function TileGL2() {
          var _this5;
          _this5 = _Backend2.call(this) || this;
          _this5._uniforms = {};
          try {
            _this5._gl = _this5._initWebGL();
          } catch (e) {
            if (typeof e === "string") {
              alert(e);
            } else if (e instanceof Error) {
              alert(e.message);
            }
          }
          return _this5;
        }
        TileGL2.isSupported = function isSupported() {
          return !!document.createElement("canvas").getContext("webgl2", {
            preserveDrawingBuffer: true
          });
        };
        var _proto7 = TileGL2.prototype;
        _proto7.schedule = function schedule(cb) {
          requestAnimationFrame(cb);
        };
        _proto7.getContainer = function getContainer() {
          return this._gl.canvas;
        };
        _proto7.setOptions = function setOptions(opts) {
          var _this6 = this;
          _Backend2.prototype.setOptions.call(this, opts);
          this._updateSize();
          var tileSet = this._options.tileSet;
          if (tileSet && "complete" in tileSet && !tileSet.complete) {
            tileSet.addEventListener("load", function() {
              return _this6._updateTexture(tileSet);
            });
          } else {
            this._updateTexture(tileSet);
          }
        };
        _proto7.draw = function draw(data, clearBefore) {
          var gl = this._gl;
          var opts = this._options;
          var x2 = data[0], y = data[1], ch = data[2], fg = data[3], bg = data[4];
          var scissorY = gl.canvas.height - (y + 1) * opts.tileHeight;
          gl.scissor(x2 * opts.tileWidth, scissorY, opts.tileWidth, opts.tileHeight);
          if (clearBefore) {
            if (opts.tileColorize) {
              gl.clearColor(0, 0, 0, 0);
            } else {
              gl.clearColor.apply(gl, parseColor(bg));
            }
            gl.clear(gl.COLOR_BUFFER_BIT);
          }
          if (!ch) {
            return;
          }
          var chars = [].concat(ch);
          var bgs = [].concat(bg);
          var fgs = [].concat(fg);
          gl.uniform2fv(this._uniforms["targetPosRel"], [x2, y]);
          for (var i = 0; i < chars.length; i++) {
            var tile = this._options.tileMap[chars[i]];
            if (!tile) {
              throw new Error('Char "' + chars[i] + '" not found in tileMap');
            }
            gl.uniform1f(this._uniforms["colorize"], opts.tileColorize ? 1 : 0);
            gl.uniform2fv(this._uniforms["tilesetPosAbs"], tile);
            if (opts.tileColorize) {
              gl.uniform4fv(this._uniforms["tint"], parseColor(fgs[i]));
              gl.uniform4fv(this._uniforms["bg"], parseColor(bgs[i]));
            }
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
          }
        };
        _proto7.clear = function clear() {
          var gl = this._gl;
          gl.clearColor.apply(gl, parseColor(this._options.bg));
          gl.scissor(0, 0, gl.canvas.width, gl.canvas.height);
          gl.clear(gl.COLOR_BUFFER_BIT);
        };
        _proto7.computeSize = function computeSize(availWidth, availHeight) {
          var width = Math.floor(availWidth / this._options.tileWidth);
          var height = Math.floor(availHeight / this._options.tileHeight);
          return [width, height];
        };
        _proto7.computeFontSize = function computeFontSize() {
          throw new Error("Tile backend does not understand font size");
        };
        _proto7.eventToPosition = function eventToPosition(x2, y) {
          var canvas = this._gl.canvas;
          var rect = canvas.getBoundingClientRect();
          x2 -= rect.left;
          y -= rect.top;
          x2 *= canvas.width / rect.width;
          y *= canvas.height / rect.height;
          if (x2 < 0 || y < 0 || x2 >= canvas.width || y >= canvas.height) {
            return [-1, -1];
          }
          return this._normalizedEventToPosition(x2, y);
        };
        _proto7._initWebGL = function _initWebGL() {
          var _this7 = this;
          var gl = document.createElement("canvas").getContext("webgl2", {
            preserveDrawingBuffer: true
          });
          window.gl = gl;
          var program = createProgram(gl, VS, FS);
          gl.useProgram(program);
          createQuad(gl);
          UNIFORMS.forEach(function(name) {
            return _this7._uniforms[name] = gl.getUniformLocation(program, name);
          });
          this._program = program;
          gl.enable(gl.BLEND);
          gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
          gl.enable(gl.SCISSOR_TEST);
          return gl;
        };
        _proto7._normalizedEventToPosition = function _normalizedEventToPosition(x2, y) {
          return [Math.floor(x2 / this._options.tileWidth), Math.floor(y / this._options.tileHeight)];
        };
        _proto7._updateSize = function _updateSize() {
          var gl = this._gl;
          var opts = this._options;
          var canvasSize = [opts.width * opts.tileWidth, opts.height * opts.tileHeight];
          gl.canvas.width = canvasSize[0];
          gl.canvas.height = canvasSize[1];
          gl.viewport(0, 0, canvasSize[0], canvasSize[1]);
          gl.uniform2fv(this._uniforms["tileSize"], [opts.tileWidth, opts.tileHeight]);
          gl.uniform2fv(this._uniforms["targetSize"], canvasSize);
        };
        _proto7._updateTexture = function _updateTexture(tileSet) {
          createTexture(this._gl, tileSet);
        };
        return TileGL2;
      }(Backend);
      var UNIFORMS = ["targetPosRel", "tilesetPosAbs", "tileSize", "targetSize", "colorize", "bg", "tint"];
      var VS = "\n#version 300 es\n\nin vec2 tilePosRel;\nout vec2 tilesetPosPx;\n\nuniform vec2 tilesetPosAbs;\nuniform vec2 tileSize;\nuniform vec2 targetSize;\nuniform vec2 targetPosRel;\n\nvoid main() {\n	vec2 targetPosPx = (targetPosRel + tilePosRel) * tileSize;\n	vec2 targetPosNdc = ((targetPosPx / targetSize)-0.5)*2.0;\n	targetPosNdc.y *= -1.0;\n\n	gl_Position = vec4(targetPosNdc, 0.0, 1.0);\n	tilesetPosPx = tilesetPosAbs + tilePosRel * tileSize;\n}".trim();
      var FS = "\n#version 300 es\nprecision highp float;\n\nin vec2 tilesetPosPx;\nout vec4 fragColor;\nuniform sampler2D image;\nuniform bool colorize;\nuniform vec4 bg;\nuniform vec4 tint;\n\nvoid main() {\n	fragColor = vec4(0, 0, 0, 1);\n\n	vec4 texel = texelFetch(image, ivec2(tilesetPosPx), 0);\n\n	if (colorize) {\n		texel.rgb = tint.a * tint.rgb + (1.0-tint.a) * texel.rgb;\n		fragColor.rgb = texel.a*texel.rgb + (1.0-texel.a)*bg.rgb;\n		fragColor.a = texel.a + (1.0-texel.a)*bg.a;\n	} else {\n		fragColor = texel;\n	}\n}".trim();
      function createProgram(gl, vss, fss) {
        var vs = gl.createShader(gl.VERTEX_SHADER);
        gl.shaderSource(vs, vss);
        gl.compileShader(vs);
        if (!gl.getShaderParameter(vs, gl.COMPILE_STATUS)) {
          throw new Error(gl.getShaderInfoLog(vs) || "");
        }
        var fs = gl.createShader(gl.FRAGMENT_SHADER);
        gl.shaderSource(fs, fss);
        gl.compileShader(fs);
        if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) {
          throw new Error(gl.getShaderInfoLog(fs) || "");
        }
        var p2 = gl.createProgram();
        gl.attachShader(p2, vs);
        gl.attachShader(p2, fs);
        gl.linkProgram(p2);
        if (!gl.getProgramParameter(p2, gl.LINK_STATUS)) {
          throw new Error(gl.getProgramInfoLog(p2) || "");
        }
        return p2;
      }
      function createQuad(gl) {
        var pos = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
        var buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, pos, gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      }
      function createTexture(gl, data) {
        var t = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, data);
        return t;
      }
      var colorCache = {};
      function parseColor(color$1) {
        if (!(color$1 in colorCache)) {
          var parsed;
          if (color$1 == "transparent") {
            parsed = [0, 0, 0, 0];
          } else if (color$1.indexOf("rgba") > -1) {
            parsed = (color$1.match(/[\d.]+/g) || []).map(Number);
            for (var i = 0; i < 3; i++) {
              parsed[i] = parsed[i] / 255;
            }
          } else {
            parsed = fromString(color$1).map(function($2) {
              return $2 / 255;
            });
            parsed.push(1);
          }
          colorCache[color$1] = parsed;
        }
        return colorCache[color$1];
      }
      function clearToAnsi(bg) {
        return "\x1B[0;48;5;" + termcolor(bg) + "m\x1B[2J";
      }
      function colorToAnsi(fg, bg) {
        return "\x1B[0;38;5;" + termcolor(fg) + ";48;5;" + termcolor(bg) + "m";
      }
      function positionToAnsi(x2, y) {
        return "\x1B[" + (y + 1) + ";" + (x2 + 1) + "H";
      }
      function termcolor(color$1) {
        var SRC_COLORS = 256;
        var DST_COLORS = 6;
        var COLOR_RATIO = DST_COLORS / SRC_COLORS;
        var rgb = fromString(color$1);
        var r = Math.floor(rgb[0] * COLOR_RATIO);
        var g = Math.floor(rgb[1] * COLOR_RATIO);
        var b = Math.floor(rgb[2] * COLOR_RATIO);
        return r * 36 + g * 6 + b * 1 + 16;
      }
      var Term = /* @__PURE__ */ function(_Backend3) {
        _inheritsLoose(Term2, _Backend3);
        function Term2() {
          var _this8;
          _this8 = _Backend3.call(this) || this;
          _this8._offset = [0, 0];
          _this8._cursor = [-1, -1];
          _this8._lastColor = "";
          return _this8;
        }
        var _proto8 = Term2.prototype;
        _proto8.schedule = function schedule(cb) {
          setTimeout(cb, 1e3 / 60);
        };
        _proto8.setOptions = function setOptions(options) {
          _Backend3.prototype.setOptions.call(this, options);
          var size = [options.width, options.height];
          var avail = this.computeSize();
          this._offset = avail.map(function(val, index2) {
            return Math.floor((val - size[index2]) / 2);
          });
        };
        _proto8.clear = function clear() {
          process.stdout.write(clearToAnsi(this._options.bg));
        };
        _proto8.draw = function draw(data, clearBefore) {
          var x2 = data[0], y = data[1], ch = data[2], fg = data[3], bg = data[4];
          var dx = this._offset[0] + x2;
          var dy = this._offset[1] + y;
          var size = this.computeSize();
          if (dx < 0 || dx >= size[0]) {
            return;
          }
          if (dy < 0 || dy >= size[1]) {
            return;
          }
          if (dx !== this._cursor[0] || dy !== this._cursor[1]) {
            process.stdout.write(positionToAnsi(dx, dy));
            this._cursor[0] = dx;
            this._cursor[1] = dy;
          }
          if (clearBefore) {
            if (!ch) {
              ch = " ";
            }
          }
          if (!ch) {
            return;
          }
          var newColor = colorToAnsi(fg, bg);
          if (newColor !== this._lastColor) {
            process.stdout.write(newColor);
            this._lastColor = newColor;
          }
          if (ch != "	") {
            var chars = [].concat(ch);
            process.stdout.write(chars[0]);
          }
          this._cursor[0]++;
          if (this._cursor[0] >= size[0]) {
            this._cursor[0] = 0;
            this._cursor[1]++;
          }
        };
        _proto8.computeFontSize = function computeFontSize() {
          throw new Error("Terminal backend has no notion of font size");
        };
        _proto8.eventToPosition = function eventToPosition(x2, y) {
          return [x2, y];
        };
        _proto8.computeSize = function computeSize() {
          return [process.stdout.columns, process.stdout.rows];
        };
        return Term2;
      }(Backend);
      var RE_COLORS = /%([bc]){([^}]*)}/g;
      var TYPE_TEXT = 0;
      var TYPE_NEWLINE = 1;
      var TYPE_FG = 2;
      var TYPE_BG = 3;
      function measure(str, maxWidth) {
        var result = {
          width: 0,
          height: 1
        };
        var tokens = tokenize(str, maxWidth);
        var lineWidth = 0;
        for (var i = 0; i < tokens.length; i++) {
          var token = tokens[i];
          switch (token.type) {
            case TYPE_TEXT:
              lineWidth += token.value.length;
              break;
            case TYPE_NEWLINE:
              result.height++;
              result.width = Math.max(result.width, lineWidth);
              lineWidth = 0;
              break;
          }
        }
        result.width = Math.max(result.width, lineWidth);
        return result;
      }
      function tokenize(str, maxWidth) {
        var result = [];
        var offset = 0;
        str.replace(RE_COLORS, function(match, type, name, index2) {
          var part2 = str.substring(offset, index2);
          if (part2.length) {
            result.push({
              type: TYPE_TEXT,
              value: part2
            });
          }
          result.push({
            type: type == "c" ? TYPE_FG : TYPE_BG,
            value: name.trim()
          });
          offset = index2 + match.length;
          return "";
        });
        var part = str.substring(offset);
        if (part.length) {
          result.push({
            type: TYPE_TEXT,
            value: part
          });
        }
        return breakLines(result, maxWidth);
      }
      function breakLines(tokens, maxWidth) {
        if (!maxWidth) {
          maxWidth = Infinity;
        }
        var i = 0;
        var lineLength = 0;
        var lastTokenWithSpace = -1;
        while (i < tokens.length) {
          var token = tokens[i];
          if (token.type == TYPE_NEWLINE) {
            lineLength = 0;
            lastTokenWithSpace = -1;
          }
          if (token.type != TYPE_TEXT) {
            i++;
            continue;
          }
          while (lineLength == 0 && token.value.charAt(0) == " ") {
            token.value = token.value.substring(1);
          }
          var _index2 = token.value.indexOf("\n");
          if (_index2 != -1) {
            token.value = breakInsideToken(tokens, i, _index2, true);
            var arr = token.value.split("");
            while (arr.length && arr[arr.length - 1] == " ") {
              arr.pop();
            }
            token.value = arr.join("");
          }
          if (!token.value.length) {
            tokens.splice(i, 1);
            continue;
          }
          if (lineLength + token.value.length > maxWidth) {
            var _index3 = -1;
            while (1) {
              var nextIndex = token.value.indexOf(" ", _index3 + 1);
              if (nextIndex == -1) {
                break;
              }
              if (lineLength + nextIndex > maxWidth) {
                break;
              }
              _index3 = nextIndex;
            }
            if (_index3 != -1) {
              token.value = breakInsideToken(tokens, i, _index3, true);
            } else if (lastTokenWithSpace != -1) {
              var _token = tokens[lastTokenWithSpace];
              var breakIndex = _token.value.lastIndexOf(" ");
              _token.value = breakInsideToken(tokens, lastTokenWithSpace, breakIndex, true);
              i = lastTokenWithSpace;
            } else {
              token.value = breakInsideToken(tokens, i, maxWidth - lineLength, false);
            }
          } else {
            lineLength += token.value.length;
            if (token.value.indexOf(" ") != -1) {
              lastTokenWithSpace = i;
            }
          }
          i++;
        }
        tokens.push({
          type: TYPE_NEWLINE
        });
        var lastTextToken = null;
        for (var _i = 0; _i < tokens.length; _i++) {
          var _token2 = tokens[_i];
          switch (_token2.type) {
            case TYPE_TEXT:
              lastTextToken = _token2;
              break;
            case TYPE_NEWLINE:
              if (lastTextToken) {
                var _arr = lastTextToken.value.split("");
                while (_arr.length && _arr[_arr.length - 1] == " ") {
                  _arr.pop();
                }
                lastTextToken.value = _arr.join("");
              }
              lastTextToken = null;
              break;
          }
        }
        tokens.pop();
        return tokens;
      }
      function breakInsideToken(tokens, tokenIndex, breakIndex, removeBreakChar) {
        var newBreakToken = {
          type: TYPE_NEWLINE
        };
        var newTextToken = {
          type: TYPE_TEXT,
          value: tokens[tokenIndex].value.substring(breakIndex + (removeBreakChar ? 1 : 0))
        };
        tokens.splice(tokenIndex + 1, 0, newBreakToken, newTextToken);
        return tokens[tokenIndex].value.substring(0, breakIndex);
      }
      var text = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        TYPE_TEXT,
        TYPE_NEWLINE,
        TYPE_FG,
        TYPE_BG,
        measure,
        tokenize
      });
      var DEFAULT_WIDTH = 80;
      var DEFAULT_HEIGHT = 25;
      var DIRS2 = {
        4: [[0, -1], [1, 0], [0, 1], [-1, 0]],
        8: [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]],
        6: [[-1, -1], [1, -1], [2, 0], [1, 1], [-1, 1], [-2, 0]]
      };
      var KEYS = {
        /** Cancel key. */
        VK_CANCEL: 3,
        /** Help key. */
        VK_HELP: 6,
        /** Backspace key. */
        VK_BACK_SPACE: 8,
        /** Tab key. */
        VK_TAB: 9,
        /** 5 key on Numpad when NumLock is unlocked. Or on Mac, clear key which is positioned at NumLock key. */
        VK_CLEAR: 12,
        /** Return/enter key on the main keyboard. */
        VK_RETURN: 13,
        /** Reserved, but not used. */
        VK_ENTER: 14,
        /** Shift key. */
        VK_SHIFT: 16,
        /** Control key. */
        VK_CONTROL: 17,
        /** Alt (Option on Mac) key. */
        VK_ALT: 18,
        /** Pause key. */
        VK_PAUSE: 19,
        /** Caps lock. */
        VK_CAPS_LOCK: 20,
        /** Escape key. */
        VK_ESCAPE: 27,
        /** Space bar. */
        VK_SPACE: 32,
        /** Page Up key. */
        VK_PAGE_UP: 33,
        /** Page Down key. */
        VK_PAGE_DOWN: 34,
        /** End key. */
        VK_END: 35,
        /** Home key. */
        VK_HOME: 36,
        /** Left arrow. */
        VK_LEFT: 37,
        /** Up arrow. */
        VK_UP: 38,
        /** Right arrow. */
        VK_RIGHT: 39,
        /** Down arrow. */
        VK_DOWN: 40,
        /** Print Screen key. */
        VK_PRINTSCREEN: 44,
        /** Ins(ert) key. */
        VK_INSERT: 45,
        /** Del(ete) key. */
        VK_DELETE: 46,
        /***/
        VK_0: 48,
        /***/
        VK_1: 49,
        /***/
        VK_2: 50,
        /***/
        VK_3: 51,
        /***/
        VK_4: 52,
        /***/
        VK_5: 53,
        /***/
        VK_6: 54,
        /***/
        VK_7: 55,
        /***/
        VK_8: 56,
        /***/
        VK_9: 57,
        /** Colon (:) key. Requires Gecko 15.0 */
        VK_COLON: 58,
        /** Semicolon (;) key. */
        VK_SEMICOLON: 59,
        /** Less-than (<) key. Requires Gecko 15.0 */
        VK_LESS_THAN: 60,
        /** Equals (=) key. */
        VK_EQUALS: 61,
        /** Greater-than (>) key. Requires Gecko 15.0 */
        VK_GREATER_THAN: 62,
        /** Question mark (?) key. Requires Gecko 15.0 */
        VK_QUESTION_MARK: 63,
        /** Atmark (@) key. Requires Gecko 15.0 */
        VK_AT: 64,
        /***/
        VK_A: 65,
        /***/
        VK_B: 66,
        /***/
        VK_C: 67,
        /***/
        VK_D: 68,
        /***/
        VK_E: 69,
        /***/
        VK_F: 70,
        /***/
        VK_G: 71,
        /***/
        VK_H: 72,
        /***/
        VK_I: 73,
        /***/
        VK_J: 74,
        /***/
        VK_K: 75,
        /***/
        VK_L: 76,
        /***/
        VK_M: 77,
        /***/
        VK_N: 78,
        /***/
        VK_O: 79,
        /***/
        VK_P: 80,
        /***/
        VK_Q: 81,
        /***/
        VK_R: 82,
        /***/
        VK_S: 83,
        /***/
        VK_T: 84,
        /***/
        VK_U: 85,
        /***/
        VK_V: 86,
        /***/
        VK_W: 87,
        /***/
        VK_X: 88,
        /***/
        VK_Y: 89,
        /***/
        VK_Z: 90,
        /***/
        VK_CONTEXT_MENU: 93,
        /** 0 on the numeric keypad. */
        VK_NUMPAD0: 96,
        /** 1 on the numeric keypad. */
        VK_NUMPAD1: 97,
        /** 2 on the numeric keypad. */
        VK_NUMPAD2: 98,
        /** 3 on the numeric keypad. */
        VK_NUMPAD3: 99,
        /** 4 on the numeric keypad. */
        VK_NUMPAD4: 100,
        /** 5 on the numeric keypad. */
        VK_NUMPAD5: 101,
        /** 6 on the numeric keypad. */
        VK_NUMPAD6: 102,
        /** 7 on the numeric keypad. */
        VK_NUMPAD7: 103,
        /** 8 on the numeric keypad. */
        VK_NUMPAD8: 104,
        /** 9 on the numeric keypad. */
        VK_NUMPAD9: 105,
        /** * on the numeric keypad. */
        VK_MULTIPLY: 106,
        /** + on the numeric keypad. */
        VK_ADD: 107,
        /***/
        VK_SEPARATOR: 108,
        /** - on the numeric keypad. */
        VK_SUBTRACT: 109,
        /** Decimal point on the numeric keypad. */
        VK_DECIMAL: 110,
        /** / on the numeric keypad. */
        VK_DIVIDE: 111,
        /** F1 key. */
        VK_F1: 112,
        /** F2 key. */
        VK_F2: 113,
        /** F3 key. */
        VK_F3: 114,
        /** F4 key. */
        VK_F4: 115,
        /** F5 key. */
        VK_F5: 116,
        /** F6 key. */
        VK_F6: 117,
        /** F7 key. */
        VK_F7: 118,
        /** F8 key. */
        VK_F8: 119,
        /** F9 key. */
        VK_F9: 120,
        /** F10 key. */
        VK_F10: 121,
        /** F11 key. */
        VK_F11: 122,
        /** F12 key. */
        VK_F12: 123,
        /** F13 key. */
        VK_F13: 124,
        /** F14 key. */
        VK_F14: 125,
        /** F15 key. */
        VK_F15: 126,
        /** F16 key. */
        VK_F16: 127,
        /** F17 key. */
        VK_F17: 128,
        /** F18 key. */
        VK_F18: 129,
        /** F19 key. */
        VK_F19: 130,
        /** F20 key. */
        VK_F20: 131,
        /** F21 key. */
        VK_F21: 132,
        /** F22 key. */
        VK_F22: 133,
        /** F23 key. */
        VK_F23: 134,
        /** F24 key. */
        VK_F24: 135,
        /** Num Lock key. */
        VK_NUM_LOCK: 144,
        /** Scroll Lock key. */
        VK_SCROLL_LOCK: 145,
        /** Circumflex (^) key. Requires Gecko 15.0 */
        VK_CIRCUMFLEX: 160,
        /** Exclamation (!) key. Requires Gecko 15.0 */
        VK_EXCLAMATION: 161,
        /** Double quote () key. Requires Gecko 15.0 */
        VK_DOUBLE_QUOTE: 162,
        /** Hash (#) key. Requires Gecko 15.0 */
        VK_HASH: 163,
        /** Dollar sign ($) key. Requires Gecko 15.0 */
        VK_DOLLAR: 164,
        /** Percent (%) key. Requires Gecko 15.0 */
        VK_PERCENT: 165,
        /** Ampersand (&) key. Requires Gecko 15.0 */
        VK_AMPERSAND: 166,
        /** Underscore (_) key. Requires Gecko 15.0 */
        VK_UNDERSCORE: 167,
        /** Open parenthesis (() key. Requires Gecko 15.0 */
        VK_OPEN_PAREN: 168,
        /** Close parenthesis ()) key. Requires Gecko 15.0 */
        VK_CLOSE_PAREN: 169,
        /* Asterisk (*) key. Requires Gecko 15.0 */
        VK_ASTERISK: 170,
        /** Plus (+) key. Requires Gecko 15.0 */
        VK_PLUS: 171,
        /** Pipe (|) key. Requires Gecko 15.0 */
        VK_PIPE: 172,
        /** Hyphen-US/docs/Minus (-) key. Requires Gecko 15.0 */
        VK_HYPHEN_MINUS: 173,
        /** Open curly bracket ({) key. Requires Gecko 15.0 */
        VK_OPEN_CURLY_BRACKET: 174,
        /** Close curly bracket (}) key. Requires Gecko 15.0 */
        VK_CLOSE_CURLY_BRACKET: 175,
        /** Tilde (~) key. Requires Gecko 15.0 */
        VK_TILDE: 176,
        /** Comma (,) key. */
        VK_COMMA: 188,
        /** Period (.) key. */
        VK_PERIOD: 190,
        /** Slash (/) key. */
        VK_SLASH: 191,
        /** Back tick (`) key. */
        VK_BACK_QUOTE: 192,
        /** Open square bracket ([) key. */
        VK_OPEN_BRACKET: 219,
        /** Back slash (\) key. */
        VK_BACK_SLASH: 220,
        /** Close square bracket (]) key. */
        VK_CLOSE_BRACKET: 221,
        /** Quote (''') key. */
        VK_QUOTE: 222,
        /** Meta key on Linux, Command key on Mac. */
        VK_META: 224,
        /** AltGr key on Linux. Requires Gecko 15.0 */
        VK_ALTGR: 225,
        /** Windows logo key on Windows. Or Super or Hyper key on Linux. Requires Gecko 15.0 */
        VK_WIN: 91,
        /** Linux support for this keycode was added in Gecko 4.0. */
        VK_KANA: 21,
        /** Linux support for this keycode was added in Gecko 4.0. */
        VK_HANGUL: 21,
        /** 英数 key on Japanese Mac keyboard. Requires Gecko 15.0 */
        VK_EISU: 22,
        /** Linux support for this keycode was added in Gecko 4.0. */
        VK_JUNJA: 23,
        /** Linux support for this keycode was added in Gecko 4.0. */
        VK_FINAL: 24,
        /** Linux support for this keycode was added in Gecko 4.0. */
        VK_HANJA: 25,
        /** Linux support for this keycode was added in Gecko 4.0. */
        VK_KANJI: 25,
        /** Linux support for this keycode was added in Gecko 4.0. */
        VK_CONVERT: 28,
        /** Linux support for this keycode was added in Gecko 4.0. */
        VK_NONCONVERT: 29,
        /** Linux support for this keycode was added in Gecko 4.0. */
        VK_ACCEPT: 30,
        /** Linux support for this keycode was added in Gecko 4.0. */
        VK_MODECHANGE: 31,
        /** Linux support for this keycode was added in Gecko 4.0. */
        VK_SELECT: 41,
        /** Linux support for this keycode was added in Gecko 4.0. */
        VK_PRINT: 42,
        /** Linux support for this keycode was added in Gecko 4.0. */
        VK_EXECUTE: 43,
        /** Linux support for this keycode was added in Gecko 4.0.	 */
        VK_SLEEP: 95
      };
      var BACKENDS = {
        "hex": Hex2,
        "rect": Rect,
        "tile": Tile,
        "tile-gl": TileGL,
        "term": Term
      };
      var DEFAULT_OPTIONS = {
        width: DEFAULT_WIDTH,
        height: DEFAULT_HEIGHT,
        transpose: false,
        layout: "rect",
        fontSize: 15,
        spacing: 1,
        border: 0,
        forceSquareRatio: false,
        fontFamily: "monospace",
        fontStyle: "",
        fg: "#ccc",
        bg: "#000",
        tileWidth: 32,
        tileHeight: 32,
        tileMap: {},
        tileSet: null,
        tileColorize: false
      };
      var Display = /* @__PURE__ */ function() {
        function Display2(options) {
          if (options === void 0) {
            options = {};
          }
          this._data = {};
          this._dirty = false;
          this._options = {};
          options = Object.assign({}, DEFAULT_OPTIONS, options);
          this.setOptions(options);
          this.DEBUG = this.DEBUG.bind(this);
          this._tick = this._tick.bind(this);
          this._backend.schedule(this._tick);
        }
        var _proto9 = Display2.prototype;
        _proto9.DEBUG = function DEBUG(x2, y, what) {
          var colors = [this._options.bg, this._options.fg];
          this.draw(x2, y, null, null, colors[what % colors.length]);
        };
        _proto9.clear = function clear() {
          this._data = {};
          this._dirty = true;
        };
        _proto9.setOptions = function setOptions(options) {
          Object.assign(this._options, options);
          if (options.width || options.height || options.fontSize || options.fontFamily || options.spacing || options.layout) {
            if (options.layout) {
              var ctor = BACKENDS[options.layout];
              this._backend = new ctor();
            }
            this._backend.setOptions(this._options);
            this._dirty = true;
          }
          return this;
        };
        _proto9.getOptions = function getOptions() {
          return this._options;
        };
        _proto9.getContainer = function getContainer() {
          return this._backend.getContainer();
        };
        _proto9.computeSize = function computeSize(availWidth, availHeight) {
          return this._backend.computeSize(availWidth, availHeight);
        };
        _proto9.computeFontSize = function computeFontSize(availWidth, availHeight) {
          return this._backend.computeFontSize(availWidth, availHeight);
        };
        _proto9.computeTileSize = function computeTileSize(availWidth, availHeight) {
          var width = Math.floor(availWidth / this._options.width);
          var height = Math.floor(availHeight / this._options.height);
          return [width, height];
        };
        _proto9.eventToPosition = function eventToPosition(e) {
          var x2, y;
          if ("touches" in e) {
            x2 = e.touches[0].clientX;
            y = e.touches[0].clientY;
          } else {
            x2 = e.clientX;
            y = e.clientY;
          }
          return this._backend.eventToPosition(x2, y);
        };
        _proto9.draw = function draw(x2, y, ch, fg, bg) {
          if (!fg) {
            fg = this._options.fg;
          }
          if (!bg) {
            bg = this._options.bg;
          }
          var key2 = x2 + "," + y;
          this._data[key2] = [x2, y, ch, fg, bg];
          if (this._dirty === true) {
            return;
          }
          if (!this._dirty) {
            this._dirty = {};
          }
          this._dirty[key2] = true;
        };
        _proto9.drawOver = function drawOver(x2, y, ch, fg, bg) {
          var key2 = x2 + "," + y;
          var existing = this._data[key2];
          if (existing) {
            existing[2] = ch || existing[2];
            existing[3] = fg || existing[3];
            existing[4] = bg || existing[4];
          } else {
            this.draw(x2, y, ch, fg, bg);
          }
        };
        _proto9.drawText = function drawText(x2, y, text$1, maxWidth) {
          var fg = null;
          var bg = null;
          var cx = x2;
          var cy = y;
          var lines = 1;
          if (!maxWidth) {
            maxWidth = this._options.width - x2;
          }
          var tokens = tokenize(text$1, maxWidth);
          while (tokens.length) {
            var token = tokens.shift();
            switch (token.type) {
              case TYPE_TEXT:
                var isSpace = false, isPrevSpace = false, isFullWidth = false, isPrevFullWidth = false;
                for (var i = 0; i < token.value.length; i++) {
                  var cc = token.value.charCodeAt(i);
                  var c = token.value.charAt(i);
                  if (this._options.layout === "term") {
                    var cch = cc >> 8;
                    var isCJK = cch === 17 || cch >= 46 && cch <= 159 || cch >= 172 && cch <= 215 || cc >= 43360 && cc <= 43391;
                    if (isCJK) {
                      this.draw(cx + 0, cy, c, fg, bg);
                      this.draw(cx + 1, cy, "	", fg, bg);
                      cx += 2;
                      continue;
                    }
                  }
                  isFullWidth = cc > 65280 && cc < 65377 || cc > 65500 && cc < 65512 || cc > 65518;
                  isSpace = c.charCodeAt(0) == 32 || c.charCodeAt(0) == 12288;
                  if (isPrevFullWidth && !isFullWidth && !isSpace) {
                    cx++;
                  }
                  if (isFullWidth && !isPrevSpace) {
                    cx++;
                  }
                  this.draw(cx++, cy, c, fg, bg);
                  isPrevSpace = isSpace;
                  isPrevFullWidth = isFullWidth;
                }
                break;
              case TYPE_FG:
                fg = token.value || null;
                break;
              case TYPE_BG:
                bg = token.value || null;
                break;
              case TYPE_NEWLINE:
                cx = x2;
                cy++;
                lines++;
                break;
            }
          }
          return lines;
        };
        _proto9._tick = function _tick() {
          this._backend.schedule(this._tick);
          if (!this._dirty) {
            return;
          }
          if (this._dirty === true) {
            this._backend.clear();
            for (var id in this._data) {
              this._draw(id, false);
            }
          } else {
            for (var key2 in this._dirty) {
              this._draw(key2, true);
            }
          }
          this._dirty = false;
        };
        _proto9._draw = function _draw(key2, clearBefore) {
          var data = this._data[key2];
          if (data[4] != this._options.bg) {
            clearBefore = true;
          }
          this._backend.draw(data, clearBefore);
        };
        return Display2;
      }();
      Display.Rect = Rect;
      Display.Hex = Hex2;
      Display.Tile = Tile;
      Display.TileGL = TileGL;
      Display.Term = Term;
      var StringGenerator = /* @__PURE__ */ function() {
        function StringGenerator2(options) {
          this._options = {
            words: false,
            order: 3,
            prior: 1e-3
          };
          Object.assign(this._options, options);
          this._boundary = String.fromCharCode(0);
          this._suffix = this._boundary;
          this._prefix = [];
          for (var i = 0; i < this._options.order; i++) {
            this._prefix.push(this._boundary);
          }
          this._priorValues = {};
          this._priorValues[this._boundary] = this._options.prior;
          this._data = {};
        }
        var _proto10 = StringGenerator2.prototype;
        _proto10.clear = function clear() {
          this._data = {};
          this._priorValues = {};
        };
        _proto10.generate = function generate() {
          var result = [this._sample(this._prefix)];
          while (result[result.length - 1] != this._boundary) {
            result.push(this._sample(result));
          }
          return this._join(result.slice(0, -1));
        };
        _proto10.observe = function observe(string) {
          var tokens = this._split(string);
          for (var i = 0; i < tokens.length; i++) {
            this._priorValues[tokens[i]] = this._options.prior;
          }
          tokens = this._prefix.concat(tokens).concat(this._suffix);
          for (var _i2 = this._options.order; _i2 < tokens.length; _i2++) {
            var context = tokens.slice(_i2 - this._options.order, _i2);
            var event = tokens[_i2];
            for (var j2 = 0; j2 < context.length; j2++) {
              var subcontext = context.slice(j2);
              this._observeEvent(subcontext, event);
            }
          }
        };
        _proto10.getStats = function getStats() {
          var parts = [];
          var priorCount = Object.keys(this._priorValues).length;
          priorCount--;
          parts.push("distinct samples: " + priorCount);
          var dataCount = Object.keys(this._data).length;
          var eventCount = 0;
          for (var p2 in this._data) {
            eventCount += Object.keys(this._data[p2]).length;
          }
          parts.push("dictionary size (contexts): " + dataCount);
          parts.push("dictionary size (events): " + eventCount);
          return parts.join(", ");
        };
        _proto10._split = function _split(str) {
          return str.split(this._options.words ? /\s+/ : "");
        };
        _proto10._join = function _join(arr) {
          return arr.join(this._options.words ? " " : "");
        };
        _proto10._observeEvent = function _observeEvent(context, event) {
          var key2 = this._join(context);
          if (!(key2 in this._data)) {
            this._data[key2] = {};
          }
          var data = this._data[key2];
          if (!(event in data)) {
            data[event] = 0;
          }
          data[event]++;
        };
        _proto10._sample = function _sample(context) {
          context = this._backoff(context);
          var key2 = this._join(context);
          var data = this._data[key2];
          var available = {};
          if (this._options.prior) {
            for (var event in this._priorValues) {
              available[event] = this._priorValues[event];
            }
            for (var _event in data) {
              available[_event] += data[_event];
            }
          } else {
            available = data;
          }
          return RNG$1.getWeightedValue(available);
        };
        _proto10._backoff = function _backoff(context) {
          if (context.length > this._options.order) {
            context = context.slice(-this._options.order);
          } else if (context.length < this._options.order) {
            context = this._prefix.slice(0, this._options.order - context.length).concat(context);
          }
          while (!(this._join(context) in this._data) && context.length > 0) {
            context = context.slice(1);
          }
          return context;
        };
        return StringGenerator2;
      }();
      var MinHeap = /* @__PURE__ */ function() {
        function MinHeap2() {
          this.heap = [];
          this.timestamp = 0;
        }
        var _proto11 = MinHeap2.prototype;
        _proto11.lessThan = function lessThan(a2, b) {
          return a2.key == b.key ? a2.timestamp < b.timestamp : a2.key < b.key;
        };
        _proto11.shift = function shift(v) {
          this.heap = this.heap.map(function(_ref) {
            var key2 = _ref.key, value = _ref.value, timestamp = _ref.timestamp;
            return {
              key: key2 + v,
              value,
              timestamp
            };
          });
        };
        _proto11.len = function len() {
          return this.heap.length;
        };
        _proto11.push = function push(value, key2) {
          this.timestamp += 1;
          var loc = this.len();
          this.heap.push({
            value,
            timestamp: this.timestamp,
            key: key2
          });
          this.updateUp(loc);
        };
        _proto11.pop = function pop() {
          if (this.len() == 0) {
            throw new Error("no element to pop");
          }
          var top = this.heap[0];
          if (this.len() > 1) {
            this.heap[0] = this.heap.pop();
            this.updateDown(0);
          } else {
            this.heap.pop();
          }
          return top;
        };
        _proto11.find = function find(v) {
          for (var i = 0; i < this.len(); i++) {
            if (v == this.heap[i].value) {
              return this.heap[i];
            }
          }
          return null;
        };
        _proto11.remove = function remove(v) {
          var index2 = null;
          for (var i = 0; i < this.len(); i++) {
            if (v == this.heap[i].value) {
              index2 = i;
            }
          }
          if (index2 === null) {
            return false;
          }
          if (this.len() > 1) {
            var last = this.heap.pop();
            if (last.value != v) {
              this.heap[index2] = last;
              this.updateDown(index2);
            }
            return true;
          } else {
            this.heap.pop();
          }
          return true;
        };
        _proto11.parentNode = function parentNode(x2) {
          return Math.floor((x2 - 1) / 2);
        };
        _proto11.leftChildNode = function leftChildNode(x2) {
          return 2 * x2 + 1;
        };
        _proto11.rightChildNode = function rightChildNode(x2) {
          return 2 * x2 + 2;
        };
        _proto11.existNode = function existNode(x2) {
          return x2 >= 0 && x2 < this.heap.length;
        };
        _proto11.swap = function swap(x2, y) {
          var t = this.heap[x2];
          this.heap[x2] = this.heap[y];
          this.heap[y] = t;
        };
        _proto11.minNode = function minNode(numbers) {
          var validnumbers = numbers.filter(this.existNode.bind(this));
          var minimal = validnumbers[0];
          for (var _iterator = _createForOfIteratorHelperLoose(validnumbers), _step; !(_step = _iterator()).done; ) {
            var i = _step.value;
            if (this.lessThan(this.heap[i], this.heap[minimal])) {
              minimal = i;
            }
          }
          return minimal;
        };
        _proto11.updateUp = function updateUp(x2) {
          if (x2 == 0) {
            return;
          }
          var parent = this.parentNode(x2);
          if (this.existNode(parent) && this.lessThan(this.heap[x2], this.heap[parent])) {
            this.swap(x2, parent);
            this.updateUp(parent);
          }
        };
        _proto11.updateDown = function updateDown(x2) {
          var leftChild = this.leftChildNode(x2);
          var rightChild = this.rightChildNode(x2);
          if (!this.existNode(leftChild)) {
            return;
          }
          var m = this.minNode([x2, leftChild, rightChild]);
          if (m != x2) {
            this.swap(x2, m);
            this.updateDown(m);
          }
        };
        _proto11.debugPrint = function debugPrint() {
          console.log(this.heap);
        };
        return MinHeap2;
      }();
      var EventQueue = /* @__PURE__ */ function() {
        function EventQueue2() {
          this._time = 0;
          this._events = new MinHeap();
        }
        var _proto12 = EventQueue2.prototype;
        _proto12.getTime = function getTime() {
          return this._time;
        };
        _proto12.clear = function clear() {
          this._events = new MinHeap();
          return this;
        };
        _proto12.add = function add2(event, time) {
          this._events.push(event, time);
        };
        _proto12.get = function get() {
          if (!this._events.len()) {
            return null;
          }
          var _this$_events$pop = this._events.pop(), time = _this$_events$pop.key, event = _this$_events$pop.value;
          if (time > 0) {
            this._time += time;
            this._events.shift(-time);
          }
          return event;
        };
        _proto12.getEventTime = function getEventTime(event) {
          var r = this._events.find(event);
          if (r) {
            var key2 = r.key;
            return key2;
          }
          return void 0;
        };
        _proto12.remove = function remove(event) {
          return this._events.remove(event);
        };
        return EventQueue2;
      }();
      var Scheduler = /* @__PURE__ */ function() {
        function Scheduler2() {
          this._queue = new EventQueue();
          this._repeat = [];
          this._current = null;
        }
        var _proto13 = Scheduler2.prototype;
        _proto13.getTime = function getTime() {
          return this._queue.getTime();
        };
        _proto13.add = function add2(item, repeat) {
          if (repeat) {
            this._repeat.push(item);
          }
          return this;
        };
        _proto13.getTimeOf = function getTimeOf(item) {
          return this._queue.getEventTime(item);
        };
        _proto13.clear = function clear() {
          this._queue.clear();
          this._repeat = [];
          this._current = null;
          return this;
        };
        _proto13.remove = function remove(item) {
          var result = this._queue.remove(item);
          var index2 = this._repeat.indexOf(item);
          if (index2 != -1) {
            this._repeat.splice(index2, 1);
          }
          if (this._current == item) {
            this._current = null;
          }
          return result;
        };
        _proto13.next = function next() {
          this._current = this._queue.get();
          return this._current;
        };
        return Scheduler2;
      }();
      var Simple = /* @__PURE__ */ function(_Scheduler) {
        _inheritsLoose(Simple2, _Scheduler);
        function Simple2() {
          return _Scheduler.apply(this, arguments) || this;
        }
        var _proto14 = Simple2.prototype;
        _proto14.add = function add2(item, repeat) {
          this._queue.add(item, 0);
          return _Scheduler.prototype.add.call(this, item, repeat);
        };
        _proto14.next = function next() {
          if (this._current !== null && this._repeat.indexOf(this._current) != -1) {
            this._queue.add(this._current, 0);
          }
          return _Scheduler.prototype.next.call(this);
        };
        return Simple2;
      }(Scheduler);
      var Speed = /* @__PURE__ */ function(_Scheduler2) {
        _inheritsLoose(Speed2, _Scheduler2);
        function Speed2() {
          return _Scheduler2.apply(this, arguments) || this;
        }
        var _proto15 = Speed2.prototype;
        _proto15.add = function add2(item, repeat, time) {
          this._queue.add(item, time !== void 0 ? time : 1 / item.getSpeed());
          return _Scheduler2.prototype.add.call(this, item, repeat);
        };
        _proto15.next = function next() {
          if (this._current && this._repeat.indexOf(this._current) != -1) {
            this._queue.add(this._current, 1 / this._current.getSpeed());
          }
          return _Scheduler2.prototype.next.call(this);
        };
        return Speed2;
      }(Scheduler);
      var Action = /* @__PURE__ */ function(_Scheduler3) {
        _inheritsLoose(Action2, _Scheduler3);
        function Action2() {
          var _this9;
          _this9 = _Scheduler3.call(this) || this;
          _this9._defaultDuration = 1;
          _this9._duration = _this9._defaultDuration;
          return _this9;
        }
        var _proto16 = Action2.prototype;
        _proto16.add = function add2(item, repeat, time) {
          this._queue.add(item, time || this._defaultDuration);
          return _Scheduler3.prototype.add.call(this, item, repeat);
        };
        _proto16.clear = function clear() {
          this._duration = this._defaultDuration;
          return _Scheduler3.prototype.clear.call(this);
        };
        _proto16.remove = function remove(item) {
          if (item == this._current) {
            this._duration = this._defaultDuration;
          }
          return _Scheduler3.prototype.remove.call(this, item);
        };
        _proto16.next = function next() {
          if (this._current !== null && this._repeat.indexOf(this._current) != -1) {
            this._queue.add(this._current, this._duration || this._defaultDuration);
            this._duration = this._defaultDuration;
          }
          return _Scheduler3.prototype.next.call(this);
        };
        _proto16.setDuration = function setDuration(time) {
          if (this._current) {
            this._duration = time;
          }
          return this;
        };
        return Action2;
      }(Scheduler);
      var index$4 = {
        Simple,
        Speed,
        Action
      };
      var FOV = /* @__PURE__ */ function() {
        function FOV2(lightPassesCallback, options) {
          if (options === void 0) {
            options = {};
          }
          this._lightPasses = lightPassesCallback;
          this._options = Object.assign({
            topology: 8
          }, options);
        }
        var _proto17 = FOV2.prototype;
        _proto17._getCircle = function _getCircle(cx, cy, r) {
          var result = [];
          var dirs, countFactor, startOffset;
          switch (this._options.topology) {
            case 4:
              countFactor = 1;
              startOffset = [0, 1];
              dirs = [DIRS2[8][7], DIRS2[8][1], DIRS2[8][3], DIRS2[8][5]];
              break;
            case 6:
              dirs = DIRS2[6];
              countFactor = 1;
              startOffset = [-1, 1];
              break;
            case 8:
              dirs = DIRS2[4];
              countFactor = 2;
              startOffset = [-1, 1];
              break;
            default:
              throw new Error("Incorrect topology for FOV computation");
          }
          var x2 = cx + startOffset[0] * r;
          var y = cy + startOffset[1] * r;
          for (var i = 0; i < dirs.length; i++) {
            for (var j2 = 0; j2 < r * countFactor; j2++) {
              result.push([x2, y]);
              x2 += dirs[i][0];
              y += dirs[i][1];
            }
          }
          return result;
        };
        return FOV2;
      }();
      var DiscreteShadowcasting = /* @__PURE__ */ function(_FOV) {
        _inheritsLoose(DiscreteShadowcasting2, _FOV);
        function DiscreteShadowcasting2() {
          return _FOV.apply(this, arguments) || this;
        }
        var _proto18 = DiscreteShadowcasting2.prototype;
        _proto18.compute = function compute(x2, y, R, callback) {
          callback(x2, y, 0, 1);
          if (!this._lightPasses(x2, y)) {
            return;
          }
          var DATA = [];
          var A, B, cx, cy, blocks;
          for (var r = 1; r <= R; r++) {
            var neighbors2 = this._getCircle(x2, y, r);
            var angle = 360 / neighbors2.length;
            for (var i = 0; i < neighbors2.length; i++) {
              cx = neighbors2[i][0];
              cy = neighbors2[i][1];
              A = angle * (i - 0.5);
              B = A + angle;
              blocks = !this._lightPasses(cx, cy);
              if (this._visibleCoords(Math.floor(A), Math.ceil(B), blocks, DATA)) {
                callback(cx, cy, r, 1);
              }
              if (DATA.length == 2 && DATA[0] == 0 && DATA[1] == 360) {
                return;
              }
            }
          }
        };
        _proto18._visibleCoords = function _visibleCoords(A, B, blocks, DATA) {
          if (A < 0) {
            var v1 = this._visibleCoords(0, B, blocks, DATA);
            var v2 = this._visibleCoords(360 + A, 360, blocks, DATA);
            return v1 || v2;
          }
          var index2 = 0;
          while (index2 < DATA.length && DATA[index2] < A) {
            index2++;
          }
          if (index2 == DATA.length) {
            if (blocks) {
              DATA.push(A, B);
            }
            return true;
          }
          var count = 0;
          if (index2 % 2) {
            while (index2 < DATA.length && DATA[index2] < B) {
              index2++;
              count++;
            }
            if (count == 0) {
              return false;
            }
            if (blocks) {
              if (count % 2) {
                DATA.splice(index2 - count, count, B);
              } else {
                DATA.splice(index2 - count, count);
              }
            }
            return true;
          } else {
            while (index2 < DATA.length && DATA[index2] < B) {
              index2++;
              count++;
            }
            if (A == DATA[index2 - count] && count == 1) {
              return false;
            }
            if (blocks) {
              if (count % 2) {
                DATA.splice(index2 - count, count, A);
              } else {
                DATA.splice(index2 - count, count, A, B);
              }
            }
            return true;
          }
        };
        return DiscreteShadowcasting2;
      }(FOV);
      var PreciseShadowcasting = /* @__PURE__ */ function(_FOV2) {
        _inheritsLoose(PreciseShadowcasting2, _FOV2);
        function PreciseShadowcasting2() {
          return _FOV2.apply(this, arguments) || this;
        }
        var _proto19 = PreciseShadowcasting2.prototype;
        _proto19.compute = function compute(x2, y, R, callback) {
          callback(x2, y, 0, 1);
          if (!this._lightPasses(x2, y)) {
            return;
          }
          var SHADOWS = [];
          var cx, cy, blocks, A1, A2, visibility;
          for (var r = 1; r <= R; r++) {
            var neighbors2 = this._getCircle(x2, y, r);
            var neighborCount = neighbors2.length;
            for (var i = 0; i < neighborCount; i++) {
              cx = neighbors2[i][0];
              cy = neighbors2[i][1];
              A1 = [i ? 2 * i - 1 : 2 * neighborCount - 1, 2 * neighborCount];
              A2 = [2 * i + 1, 2 * neighborCount];
              blocks = !this._lightPasses(cx, cy);
              visibility = this._checkVisibility(A1, A2, blocks, SHADOWS);
              if (visibility) {
                callback(cx, cy, r, visibility);
              }
              if (SHADOWS.length == 2 && SHADOWS[0][0] == 0 && SHADOWS[1][0] == SHADOWS[1][1]) {
                return;
              }
            }
          }
        };
        _proto19._checkVisibility = function _checkVisibility(A1, A2, blocks, SHADOWS) {
          if (A1[0] > A2[0]) {
            var v1 = this._checkVisibility(A1, [A1[1], A1[1]], blocks, SHADOWS);
            var v2 = this._checkVisibility([0, 1], A2, blocks, SHADOWS);
            return (v1 + v2) / 2;
          }
          var index1 = 0, edge1 = false;
          while (index1 < SHADOWS.length) {
            var old = SHADOWS[index1];
            var diff = old[0] * A1[1] - A1[0] * old[1];
            if (diff >= 0) {
              if (diff == 0 && !(index1 % 2)) {
                edge1 = true;
              }
              break;
            }
            index1++;
          }
          var index2 = SHADOWS.length, edge2 = false;
          while (index2--) {
            var _old = SHADOWS[index2];
            var _diff = A2[0] * _old[1] - _old[0] * A2[1];
            if (_diff >= 0) {
              if (_diff == 0 && index2 % 2) {
                edge2 = true;
              }
              break;
            }
          }
          var visible = true;
          if (index1 == index2 && (edge1 || edge2)) {
            visible = false;
          } else if (edge1 && edge2 && index1 + 1 == index2 && index2 % 2) {
            visible = false;
          } else if (index1 > index2 && index1 % 2) {
            visible = false;
          }
          if (!visible) {
            return 0;
          }
          var visibleLength;
          var remove = index2 - index1 + 1;
          if (remove % 2) {
            if (index1 % 2) {
              var P2 = SHADOWS[index1];
              visibleLength = (A2[0] * P2[1] - P2[0] * A2[1]) / (P2[1] * A2[1]);
              if (blocks) {
                SHADOWS.splice(index1, remove, A2);
              }
            } else {
              var _P = SHADOWS[index2];
              visibleLength = (_P[0] * A1[1] - A1[0] * _P[1]) / (A1[1] * _P[1]);
              if (blocks) {
                SHADOWS.splice(index1, remove, A1);
              }
            }
          } else {
            if (index1 % 2) {
              var P1 = SHADOWS[index1];
              var P22 = SHADOWS[index2];
              visibleLength = (P22[0] * P1[1] - P1[0] * P22[1]) / (P1[1] * P22[1]);
              if (blocks) {
                SHADOWS.splice(index1, remove);
              }
            } else {
              if (blocks) {
                SHADOWS.splice(index1, remove, A1, A2);
              }
              return 1;
            }
          }
          var arcLength = (A2[0] * A1[1] - A1[0] * A2[1]) / (A1[1] * A2[1]);
          return visibleLength / arcLength;
        };
        return PreciseShadowcasting2;
      }(FOV);
      var OCTANTS = [[-1, 0, 0, 1], [0, -1, 1, 0], [0, -1, -1, 0], [-1, 0, 0, -1], [1, 0, 0, -1], [0, 1, -1, 0], [0, 1, 1, 0], [1, 0, 0, 1]];
      var RecursiveShadowcasting = /* @__PURE__ */ function(_FOV3) {
        _inheritsLoose(RecursiveShadowcasting2, _FOV3);
        function RecursiveShadowcasting2() {
          return _FOV3.apply(this, arguments) || this;
        }
        var _proto20 = RecursiveShadowcasting2.prototype;
        _proto20.compute = function compute(x2, y, R, callback) {
          callback(x2, y, 0, 1);
          for (var i = 0; i < OCTANTS.length; i++) {
            this._renderOctant(x2, y, OCTANTS[i], R, callback);
          }
        };
        _proto20.compute180 = function compute180(x2, y, R, dir, callback) {
          callback(x2, y, 0, 1);
          var previousOctant = (dir - 1 + 8) % 8;
          var nextPreviousOctant = (dir - 2 + 8) % 8;
          var nextOctant = (dir + 1 + 8) % 8;
          this._renderOctant(x2, y, OCTANTS[nextPreviousOctant], R, callback);
          this._renderOctant(x2, y, OCTANTS[previousOctant], R, callback);
          this._renderOctant(x2, y, OCTANTS[dir], R, callback);
          this._renderOctant(x2, y, OCTANTS[nextOctant], R, callback);
        };
        _proto20.compute90 = function compute90(x2, y, R, dir, callback) {
          callback(x2, y, 0, 1);
          var previousOctant = (dir - 1 + 8) % 8;
          this._renderOctant(x2, y, OCTANTS[dir], R, callback);
          this._renderOctant(x2, y, OCTANTS[previousOctant], R, callback);
        };
        _proto20._renderOctant = function _renderOctant(x2, y, octant, R, callback) {
          this._castVisibility(x2, y, 1, 1, 0, R + 1, octant[0], octant[1], octant[2], octant[3], callback);
        };
        _proto20._castVisibility = function _castVisibility(startX, startY, row, visSlopeStart, visSlopeEnd, radius, xx, xy, yx, yy, callback) {
          if (visSlopeStart < visSlopeEnd) {
            return;
          }
          for (var i = row; i <= radius; i++) {
            var dx = -i - 1;
            var dy = -i;
            var blocked = false;
            var newStart = 0;
            while (dx <= 0) {
              dx += 1;
              var mapX = startX + dx * xx + dy * xy;
              var mapY = startY + dx * yx + dy * yy;
              var slopeStart = (dx - 0.5) / (dy + 0.5);
              var slopeEnd = (dx + 0.5) / (dy - 0.5);
              if (slopeEnd > visSlopeStart) {
                continue;
              }
              if (slopeStart < visSlopeEnd) {
                break;
              }
              if (dx * dx + dy * dy < radius * radius) {
                callback(mapX, mapY, i, 1);
              }
              if (!blocked) {
                if (!this._lightPasses(mapX, mapY) && i < radius) {
                  blocked = true;
                  this._castVisibility(startX, startY, i + 1, visSlopeStart, slopeStart, radius, xx, xy, yx, yy, callback);
                  newStart = slopeEnd;
                }
              } else {
                if (!this._lightPasses(mapX, mapY)) {
                  newStart = slopeEnd;
                  continue;
                }
                blocked = false;
                visSlopeStart = newStart;
              }
            }
            if (blocked) {
              break;
            }
          }
        };
        return RecursiveShadowcasting2;
      }(FOV);
      var index$3 = {
        DiscreteShadowcasting,
        PreciseShadowcasting,
        RecursiveShadowcasting
      };
      var Map2 = /* @__PURE__ */ function() {
        function Map3(width, height) {
          if (width === void 0) {
            width = DEFAULT_WIDTH;
          }
          if (height === void 0) {
            height = DEFAULT_HEIGHT;
          }
          this._width = width;
          this._height = height;
        }
        var _proto21 = Map3.prototype;
        _proto21._fillMap = function _fillMap(value) {
          var map = [];
          for (var i = 0; i < this._width; i++) {
            map.push([]);
            for (var j2 = 0; j2 < this._height; j2++) {
              map[i].push(value);
            }
          }
          return map;
        };
        return Map3;
      }();
      var Arena = /* @__PURE__ */ function(_Map) {
        _inheritsLoose(Arena2, _Map);
        function Arena2() {
          return _Map.apply(this, arguments) || this;
        }
        var _proto22 = Arena2.prototype;
        _proto22.create = function create(callback) {
          var w = this._width - 1;
          var h = this._height - 1;
          for (var i = 0; i <= w; i++) {
            for (var j2 = 0; j2 <= h; j2++) {
              var empty = i && j2 && i < w && j2 < h;
              callback(i, j2, empty ? 0 : 1);
            }
          }
          return this;
        };
        return Arena2;
      }(Map2);
      var Dungeon = /* @__PURE__ */ function(_Map2) {
        _inheritsLoose(Dungeon2, _Map2);
        function Dungeon2(width, height) {
          var _this10;
          _this10 = _Map2.call(this, width, height) || this;
          _this10._rooms = [];
          _this10._corridors = [];
          return _this10;
        }
        var _proto23 = Dungeon2.prototype;
        _proto23.getRooms = function getRooms() {
          return this._rooms;
        };
        _proto23.getCorridors = function getCorridors() {
          return this._corridors;
        };
        return Dungeon2;
      }(Map2);
      var Feature = function Feature2() {
      };
      var Room = /* @__PURE__ */ function(_Feature) {
        _inheritsLoose(Room2, _Feature);
        function Room2(x1, y1, x2, y2, doorX, doorY) {
          var _this11;
          _this11 = _Feature.call(this) || this;
          _this11._x1 = x1;
          _this11._y1 = y1;
          _this11._x2 = x2;
          _this11._y2 = y2;
          _this11._doors = {};
          if (doorX !== void 0 && doorY !== void 0) {
            _this11.addDoor(doorX, doorY);
          }
          return _this11;
        }
        Room2.createRandomAt = function createRandomAt(x2, y, dx, dy, options) {
          var min = options.roomWidth[0];
          var max = options.roomWidth[1];
          var width = RNG$1.getUniformInt(min, max);
          min = options.roomHeight[0];
          max = options.roomHeight[1];
          var height = RNG$1.getUniformInt(min, max);
          if (dx == 1) {
            var y2 = y - Math.floor(RNG$1.getUniform() * height);
            return new this(x2 + 1, y2, x2 + width, y2 + height - 1, x2, y);
          }
          if (dx == -1) {
            var _y = y - Math.floor(RNG$1.getUniform() * height);
            return new this(x2 - width, _y, x2 - 1, _y + height - 1, x2, y);
          }
          if (dy == 1) {
            var x22 = x2 - Math.floor(RNG$1.getUniform() * width);
            return new this(x22, y + 1, x22 + width - 1, y + height, x2, y);
          }
          if (dy == -1) {
            var _x = x2 - Math.floor(RNG$1.getUniform() * width);
            return new this(_x, y - height, _x + width - 1, y - 1, x2, y);
          }
          throw new Error("dx or dy must be 1 or -1");
        };
        Room2.createRandomCenter = function createRandomCenter(cx, cy, options) {
          var min = options.roomWidth[0];
          var max = options.roomWidth[1];
          var width = RNG$1.getUniformInt(min, max);
          min = options.roomHeight[0];
          max = options.roomHeight[1];
          var height = RNG$1.getUniformInt(min, max);
          var x1 = cx - Math.floor(RNG$1.getUniform() * width);
          var y1 = cy - Math.floor(RNG$1.getUniform() * height);
          var x2 = x1 + width - 1;
          var y2 = y1 + height - 1;
          return new this(x1, y1, x2, y2);
        };
        Room2.createRandom = function createRandom(availWidth, availHeight, options) {
          var min = options.roomWidth[0];
          var max = options.roomWidth[1];
          var width = RNG$1.getUniformInt(min, max);
          min = options.roomHeight[0];
          max = options.roomHeight[1];
          var height = RNG$1.getUniformInt(min, max);
          var left = availWidth - width - 1;
          var top = availHeight - height - 1;
          var x1 = 1 + Math.floor(RNG$1.getUniform() * left);
          var y1 = 1 + Math.floor(RNG$1.getUniform() * top);
          var x2 = x1 + width - 1;
          var y2 = y1 + height - 1;
          return new this(x1, y1, x2, y2);
        };
        var _proto24 = Room2.prototype;
        _proto24.addDoor = function addDoor(x2, y) {
          this._doors[x2 + "," + y] = 1;
          return this;
        };
        _proto24.getDoors = function getDoors(cb) {
          for (var key2 in this._doors) {
            var parts = key2.split(",");
            cb(parseInt(parts[0]), parseInt(parts[1]));
          }
          return this;
        };
        _proto24.clearDoors = function clearDoors() {
          this._doors = {};
          return this;
        };
        _proto24.addDoors = function addDoors(isWallCallback) {
          var left = this._x1 - 1;
          var right = this._x2 + 1;
          var top = this._y1 - 1;
          var bottom = this._y2 + 1;
          for (var x2 = left; x2 <= right; x2++) {
            for (var y = top; y <= bottom; y++) {
              if (x2 != left && x2 != right && y != top && y != bottom) {
                continue;
              }
              if (isWallCallback(x2, y)) {
                continue;
              }
              this.addDoor(x2, y);
            }
          }
          return this;
        };
        _proto24.debug = function debug() {
          console.log("room", this._x1, this._y1, this._x2, this._y2);
        };
        _proto24.isValid = function isValid(isWallCallback, canBeDugCallback) {
          var left = this._x1 - 1;
          var right = this._x2 + 1;
          var top = this._y1 - 1;
          var bottom = this._y2 + 1;
          for (var x2 = left; x2 <= right; x2++) {
            for (var y = top; y <= bottom; y++) {
              if (x2 == left || x2 == right || y == top || y == bottom) {
                if (!isWallCallback(x2, y)) {
                  return false;
                }
              } else {
                if (!canBeDugCallback(x2, y)) {
                  return false;
                }
              }
            }
          }
          return true;
        };
        _proto24.create = function create(digCallback) {
          var left = this._x1 - 1;
          var right = this._x2 + 1;
          var top = this._y1 - 1;
          var bottom = this._y2 + 1;
          var value = 0;
          for (var x2 = left; x2 <= right; x2++) {
            for (var y = top; y <= bottom; y++) {
              if (x2 + "," + y in this._doors) {
                value = 2;
              } else if (x2 == left || x2 == right || y == top || y == bottom) {
                value = 1;
              } else {
                value = 0;
              }
              digCallback(x2, y, value);
            }
          }
        };
        _proto24.getCenter = function getCenter() {
          return [Math.round((this._x1 + this._x2) / 2), Math.round((this._y1 + this._y2) / 2)];
        };
        _proto24.getLeft = function getLeft() {
          return this._x1;
        };
        _proto24.getRight = function getRight() {
          return this._x2;
        };
        _proto24.getTop = function getTop() {
          return this._y1;
        };
        _proto24.getBottom = function getBottom() {
          return this._y2;
        };
        return Room2;
      }(Feature);
      var Corridor = /* @__PURE__ */ function(_Feature2) {
        _inheritsLoose(Corridor2, _Feature2);
        function Corridor2(startX, startY, endX, endY) {
          var _this12;
          _this12 = _Feature2.call(this) || this;
          _this12._startX = startX;
          _this12._startY = startY;
          _this12._endX = endX;
          _this12._endY = endY;
          _this12._endsWithAWall = true;
          return _this12;
        }
        Corridor2.createRandomAt = function createRandomAt(x2, y, dx, dy, options) {
          var min = options.corridorLength[0];
          var max = options.corridorLength[1];
          var length = RNG$1.getUniformInt(min, max);
          return new this(x2, y, x2 + dx * length, y + dy * length);
        };
        var _proto25 = Corridor2.prototype;
        _proto25.debug = function debug() {
          console.log("corridor", this._startX, this._startY, this._endX, this._endY);
        };
        _proto25.isValid = function isValid(isWallCallback, canBeDugCallback) {
          var sx = this._startX;
          var sy = this._startY;
          var dx = this._endX - sx;
          var dy = this._endY - sy;
          var length = 1 + Math.max(Math.abs(dx), Math.abs(dy));
          if (dx) {
            dx = dx / Math.abs(dx);
          }
          if (dy) {
            dy = dy / Math.abs(dy);
          }
          var nx = dy;
          var ny = -dx;
          var ok = true;
          for (var i = 0; i < length; i++) {
            var x2 = sx + i * dx;
            var y = sy + i * dy;
            if (!canBeDugCallback(x2, y)) {
              ok = false;
            }
            if (!isWallCallback(x2 + nx, y + ny)) {
              ok = false;
            }
            if (!isWallCallback(x2 - nx, y - ny)) {
              ok = false;
            }
            if (!ok) {
              length = i;
              this._endX = x2 - dx;
              this._endY = y - dy;
              break;
            }
          }
          if (length == 0) {
            return false;
          }
          if (length == 1 && isWallCallback(this._endX + dx, this._endY + dy)) {
            return false;
          }
          var firstCornerBad = !isWallCallback(this._endX + dx + nx, this._endY + dy + ny);
          var secondCornerBad = !isWallCallback(this._endX + dx - nx, this._endY + dy - ny);
          this._endsWithAWall = isWallCallback(this._endX + dx, this._endY + dy);
          if ((firstCornerBad || secondCornerBad) && this._endsWithAWall) {
            return false;
          }
          return true;
        };
        _proto25.create = function create(digCallback) {
          var sx = this._startX;
          var sy = this._startY;
          var dx = this._endX - sx;
          var dy = this._endY - sy;
          var length = 1 + Math.max(Math.abs(dx), Math.abs(dy));
          if (dx) {
            dx = dx / Math.abs(dx);
          }
          if (dy) {
            dy = dy / Math.abs(dy);
          }
          for (var i = 0; i < length; i++) {
            var x2 = sx + i * dx;
            var y = sy + i * dy;
            digCallback(x2, y, 0);
          }
          return true;
        };
        _proto25.createPriorityWalls = function createPriorityWalls(priorityWallCallback) {
          if (!this._endsWithAWall) {
            return;
          }
          var sx = this._startX;
          var sy = this._startY;
          var dx = this._endX - sx;
          var dy = this._endY - sy;
          if (dx) {
            dx = dx / Math.abs(dx);
          }
          if (dy) {
            dy = dy / Math.abs(dy);
          }
          var nx = dy;
          var ny = -dx;
          priorityWallCallback(this._endX + dx, this._endY + dy);
          priorityWallCallback(this._endX + nx, this._endY + ny);
          priorityWallCallback(this._endX - nx, this._endY - ny);
        };
        return Corridor2;
      }(Feature);
      var Uniform = /* @__PURE__ */ function(_Dungeon) {
        _inheritsLoose(Uniform2, _Dungeon);
        function Uniform2(width, height, options) {
          var _this13;
          _this13 = _Dungeon.call(this, width, height) || this;
          _this13._options = {
            roomWidth: [3, 9],
            roomHeight: [3, 5],
            roomDugPercentage: 0.1,
            timeLimit: 1e3
            /* we stop after this much time has passed (msec) */
          };
          Object.assign(_this13._options, options);
          _this13._map = [];
          _this13._dug = 0;
          _this13._roomAttempts = 20;
          _this13._corridorAttempts = 20;
          _this13._connected = [];
          _this13._unconnected = [];
          _this13._digCallback = _this13._digCallback.bind(_assertThisInitialized(_this13));
          _this13._canBeDugCallback = _this13._canBeDugCallback.bind(_assertThisInitialized(_this13));
          _this13._isWallCallback = _this13._isWallCallback.bind(_assertThisInitialized(_this13));
          return _this13;
        }
        var _proto26 = Uniform2.prototype;
        _proto26.create = function create(callback) {
          var t1 = Date.now();
          while (1) {
            var t2 = Date.now();
            if (t2 - t1 > this._options.timeLimit) {
              return null;
            }
            this._map = this._fillMap(1);
            this._dug = 0;
            this._rooms = [];
            this._unconnected = [];
            this._generateRooms();
            if (this._rooms.length < 2) {
              continue;
            }
            if (this._generateCorridors()) {
              break;
            }
          }
          if (callback) {
            for (var i = 0; i < this._width; i++) {
              for (var j2 = 0; j2 < this._height; j2++) {
                callback(i, j2, this._map[i][j2]);
              }
            }
          }
          return this;
        };
        _proto26._generateRooms = function _generateRooms() {
          var w = this._width - 2;
          var h = this._height - 2;
          var room;
          do {
            room = this._generateRoom();
            if (this._dug / (w * h) > this._options.roomDugPercentage) {
              break;
            }
          } while (room);
        };
        _proto26._generateRoom = function _generateRoom() {
          var count = 0;
          while (count < this._roomAttempts) {
            count++;
            var room = Room.createRandom(this._width, this._height, this._options);
            if (!room.isValid(this._isWallCallback, this._canBeDugCallback)) {
              continue;
            }
            room.create(this._digCallback);
            this._rooms.push(room);
            return room;
          }
          return null;
        };
        _proto26._generateCorridors = function _generateCorridors() {
          var cnt = 0;
          while (cnt < this._corridorAttempts) {
            cnt++;
            this._corridors = [];
            this._map = this._fillMap(1);
            for (var i = 0; i < this._rooms.length; i++) {
              var room = this._rooms[i];
              room.clearDoors();
              room.create(this._digCallback);
            }
            this._unconnected = RNG$1.shuffle(this._rooms.slice());
            this._connected = [];
            if (this._unconnected.length) {
              this._connected.push(this._unconnected.pop());
            }
            while (1) {
              var connected = RNG$1.getItem(this._connected);
              if (!connected) {
                break;
              }
              var room1 = this._closestRoom(this._unconnected, connected);
              if (!room1) {
                break;
              }
              var room2 = this._closestRoom(this._connected, room1);
              if (!room2) {
                break;
              }
              var ok = this._connectRooms(room1, room2);
              if (!ok) {
                break;
              }
              if (!this._unconnected.length) {
                return true;
              }
            }
          }
          return false;
        };
        _proto26._closestRoom = function _closestRoom(rooms, room) {
          var dist = Infinity;
          var center = room.getCenter();
          var result = null;
          for (var i = 0; i < rooms.length; i++) {
            var r = rooms[i];
            var c = r.getCenter();
            var dx = c[0] - center[0];
            var dy = c[1] - center[1];
            var d = dx * dx + dy * dy;
            if (d < dist) {
              dist = d;
              result = r;
            }
          }
          return result;
        };
        _proto26._connectRooms = function _connectRooms(room1, room2) {
          var center1 = room1.getCenter();
          var center2 = room2.getCenter();
          var diffX = center2[0] - center1[0];
          var diffY = center2[1] - center1[1];
          var start;
          var end;
          var dirIndex1, dirIndex2, min, max, index2;
          if (Math.abs(diffX) < Math.abs(diffY)) {
            dirIndex1 = diffY > 0 ? 2 : 0;
            dirIndex2 = (dirIndex1 + 2) % 4;
            min = room2.getLeft();
            max = room2.getRight();
            index2 = 0;
          } else {
            dirIndex1 = diffX > 0 ? 1 : 3;
            dirIndex2 = (dirIndex1 + 2) % 4;
            min = room2.getTop();
            max = room2.getBottom();
            index2 = 1;
          }
          start = this._placeInWall(room1, dirIndex1);
          if (!start) {
            return false;
          }
          if (start[index2] >= min && start[index2] <= max) {
            end = start.slice();
            var value = 0;
            switch (dirIndex2) {
              case 0:
                value = room2.getTop() - 1;
                break;
              case 1:
                value = room2.getRight() + 1;
                break;
              case 2:
                value = room2.getBottom() + 1;
                break;
              case 3:
                value = room2.getLeft() - 1;
                break;
            }
            end[(index2 + 1) % 2] = value;
            this._digLine([start, end]);
          } else if (start[index2] < min - 1 || start[index2] > max + 1) {
            var diff = start[index2] - center2[index2];
            var rotation = 0;
            switch (dirIndex2) {
              case 0:
              case 1:
                rotation = diff < 0 ? 3 : 1;
                break;
              case 2:
              case 3:
                rotation = diff < 0 ? 1 : 3;
                break;
            }
            dirIndex2 = (dirIndex2 + rotation) % 4;
            end = this._placeInWall(room2, dirIndex2);
            if (!end) {
              return false;
            }
            var mid = [0, 0];
            mid[index2] = start[index2];
            var index22 = (index2 + 1) % 2;
            mid[index22] = end[index22];
            this._digLine([start, mid, end]);
          } else {
            var _index4 = (index2 + 1) % 2;
            end = this._placeInWall(room2, dirIndex2);
            if (!end) {
              return false;
            }
            var _mid = Math.round((end[_index4] + start[_index4]) / 2);
            var mid1 = [0, 0];
            var mid2 = [0, 0];
            mid1[index2] = start[index2];
            mid1[_index4] = _mid;
            mid2[index2] = end[index2];
            mid2[_index4] = _mid;
            this._digLine([start, mid1, mid2, end]);
          }
          room1.addDoor(start[0], start[1]);
          room2.addDoor(end[0], end[1]);
          index2 = this._unconnected.indexOf(room1);
          if (index2 != -1) {
            this._unconnected.splice(index2, 1);
            this._connected.push(room1);
          }
          index2 = this._unconnected.indexOf(room2);
          if (index2 != -1) {
            this._unconnected.splice(index2, 1);
            this._connected.push(room2);
          }
          return true;
        };
        _proto26._placeInWall = function _placeInWall(room, dirIndex) {
          var start = [0, 0];
          var dir = [0, 0];
          var length = 0;
          switch (dirIndex) {
            case 0:
              dir = [1, 0];
              start = [room.getLeft(), room.getTop() - 1];
              length = room.getRight() - room.getLeft() + 1;
              break;
            case 1:
              dir = [0, 1];
              start = [room.getRight() + 1, room.getTop()];
              length = room.getBottom() - room.getTop() + 1;
              break;
            case 2:
              dir = [1, 0];
              start = [room.getLeft(), room.getBottom() + 1];
              length = room.getRight() - room.getLeft() + 1;
              break;
            case 3:
              dir = [0, 1];
              start = [room.getLeft() - 1, room.getTop()];
              length = room.getBottom() - room.getTop() + 1;
              break;
          }
          var avail = [];
          var lastBadIndex = -2;
          for (var i = 0; i < length; i++) {
            var x2 = start[0] + i * dir[0];
            var y = start[1] + i * dir[1];
            avail.push(null);
            var isWall = this._map[x2][y] == 1;
            if (isWall) {
              if (lastBadIndex != i - 1) {
                avail[i] = [x2, y];
              }
            } else {
              lastBadIndex = i;
              if (i) {
                avail[i - 1] = null;
              }
            }
          }
          for (var _i3 = avail.length - 1; _i3 >= 0; _i3--) {
            if (!avail[_i3]) {
              avail.splice(_i3, 1);
            }
          }
          return avail.length ? RNG$1.getItem(avail) : null;
        };
        _proto26._digLine = function _digLine(points) {
          for (var i = 1; i < points.length; i++) {
            var start = points[i - 1];
            var end = points[i];
            var corridor = new Corridor(start[0], start[1], end[0], end[1]);
            corridor.create(this._digCallback);
            this._corridors.push(corridor);
          }
        };
        _proto26._digCallback = function _digCallback(x2, y, value) {
          this._map[x2][y] = value;
          if (value == 0) {
            this._dug++;
          }
        };
        _proto26._isWallCallback = function _isWallCallback(x2, y) {
          if (x2 < 0 || y < 0 || x2 >= this._width || y >= this._height) {
            return false;
          }
          return this._map[x2][y] == 1;
        };
        _proto26._canBeDugCallback = function _canBeDugCallback(x2, y) {
          if (x2 < 1 || y < 1 || x2 + 1 >= this._width || y + 1 >= this._height) {
            return false;
          }
          return this._map[x2][y] == 1;
        };
        return Uniform2;
      }(Dungeon);
      var Cellular = /* @__PURE__ */ function(_Map3) {
        _inheritsLoose(Cellular2, _Map3);
        function Cellular2(width, height, options) {
          var _this14;
          if (options === void 0) {
            options = {};
          }
          _this14 = _Map3.call(this, width, height) || this;
          _this14._options = {
            born: [5, 6, 7, 8],
            survive: [4, 5, 6, 7, 8],
            topology: 8
          };
          _this14.setOptions(options);
          _this14._dirs = DIRS2[_this14._options.topology];
          _this14._map = _this14._fillMap(0);
          return _this14;
        }
        var _proto27 = Cellular2.prototype;
        _proto27.randomize = function randomize2(probability) {
          for (var i = 0; i < this._width; i++) {
            for (var j2 = 0; j2 < this._height; j2++) {
              this._map[i][j2] = RNG$1.getUniform() < probability ? 1 : 0;
            }
          }
          return this;
        };
        _proto27.setOptions = function setOptions(options) {
          Object.assign(this._options, options);
        };
        _proto27.set = function set(x2, y, value) {
          this._map[x2][y] = value;
        };
        _proto27.create = function create(callback) {
          var newMap = this._fillMap(0);
          var born = this._options.born;
          var survive = this._options.survive;
          for (var j2 = 0; j2 < this._height; j2++) {
            var widthStep = 1;
            var widthStart = 0;
            if (this._options.topology == 6) {
              widthStep = 2;
              widthStart = j2 % 2;
            }
            for (var i = widthStart; i < this._width; i += widthStep) {
              var cur = this._map[i][j2];
              var ncount = this._getNeighbors(i, j2);
              if (cur && survive.indexOf(ncount) != -1) {
                newMap[i][j2] = 1;
              } else if (!cur && born.indexOf(ncount) != -1) {
                newMap[i][j2] = 1;
              }
            }
          }
          this._map = newMap;
          callback && this._serviceCallback(callback);
        };
        _proto27._serviceCallback = function _serviceCallback(callback) {
          for (var j2 = 0; j2 < this._height; j2++) {
            var widthStep = 1;
            var widthStart = 0;
            if (this._options.topology == 6) {
              widthStep = 2;
              widthStart = j2 % 2;
            }
            for (var i = widthStart; i < this._width; i += widthStep) {
              callback(i, j2, this._map[i][j2]);
            }
          }
        };
        _proto27._getNeighbors = function _getNeighbors(cx, cy) {
          var result = 0;
          for (var i = 0; i < this._dirs.length; i++) {
            var dir = this._dirs[i];
            var x2 = cx + dir[0];
            var y = cy + dir[1];
            if (x2 < 0 || x2 >= this._width || y < 0 || y >= this._height) {
              continue;
            }
            result += this._map[x2][y] == 1 ? 1 : 0;
          }
          return result;
        };
        _proto27.connect = function connect(callback, value, connectionCallback) {
          if (!value) value = 0;
          var allFreeSpace = [];
          var notConnected = {};
          var widthStep = 1;
          var widthStarts = [0, 0];
          if (this._options.topology == 6) {
            widthStep = 2;
            widthStarts = [0, 1];
          }
          for (var y = 0; y < this._height; y++) {
            for (var x2 = widthStarts[y % 2]; x2 < this._width; x2 += widthStep) {
              if (this._freeSpace(x2, y, value)) {
                var p2 = [x2, y];
                notConnected[this._pointKey(p2)] = p2;
                allFreeSpace.push([x2, y]);
              }
            }
          }
          var start = allFreeSpace[RNG$1.getUniformInt(0, allFreeSpace.length - 1)];
          var key2 = this._pointKey(start);
          var connected = {};
          connected[key2] = start;
          delete notConnected[key2];
          this._findConnected(connected, notConnected, [start], false, value);
          while (Object.keys(notConnected).length > 0) {
            var _p = this._getFromTo(connected, notConnected);
            var from = _p[0];
            var to = _p[1];
            var local = {};
            local[this._pointKey(from)] = from;
            this._findConnected(local, notConnected, [from], true, value);
            var tunnelFn = this._options.topology == 6 ? this._tunnelToConnected6 : this._tunnelToConnected;
            tunnelFn.call(this, to, from, connected, notConnected, value, connectionCallback);
            for (var k in local) {
              var pp = local[k];
              this._map[pp[0]][pp[1]] = value;
              connected[k] = pp;
              delete notConnected[k];
            }
          }
          callback && this._serviceCallback(callback);
        };
        _proto27._getFromTo = function _getFromTo(connected, notConnected) {
          var from = [0, 0], to = [0, 0], d;
          var connectedKeys = Object.keys(connected);
          var notConnectedKeys = Object.keys(notConnected);
          for (var i = 0; i < 5; i++) {
            if (connectedKeys.length < notConnectedKeys.length) {
              var keys = connectedKeys;
              to = connected[keys[RNG$1.getUniformInt(0, keys.length - 1)]];
              from = this._getClosest(to, notConnected);
            } else {
              var _keys = notConnectedKeys;
              from = notConnected[_keys[RNG$1.getUniformInt(0, _keys.length - 1)]];
              to = this._getClosest(from, connected);
            }
            d = (from[0] - to[0]) * (from[0] - to[0]) + (from[1] - to[1]) * (from[1] - to[1]);
            if (d < 64) {
              break;
            }
          }
          return [from, to];
        };
        _proto27._getClosest = function _getClosest(point, space) {
          var minPoint = null;
          var minDist = null;
          for (var k in space) {
            var p2 = space[k];
            var d = (p2[0] - point[0]) * (p2[0] - point[0]) + (p2[1] - point[1]) * (p2[1] - point[1]);
            if (minDist == null || d < minDist) {
              minDist = d;
              minPoint = p2;
            }
          }
          return minPoint;
        };
        _proto27._findConnected = function _findConnected(connected, notConnected, stack, keepNotConnected, value) {
          while (stack.length > 0) {
            var p2 = stack.splice(0, 1)[0];
            var tests = void 0;
            if (this._options.topology == 6) {
              tests = [[p2[0] + 2, p2[1]], [p2[0] + 1, p2[1] - 1], [p2[0] - 1, p2[1] - 1], [p2[0] - 2, p2[1]], [p2[0] - 1, p2[1] + 1], [p2[0] + 1, p2[1] + 1]];
            } else {
              tests = [[p2[0] + 1, p2[1]], [p2[0] - 1, p2[1]], [p2[0], p2[1] + 1], [p2[0], p2[1] - 1]];
            }
            for (var i = 0; i < tests.length; i++) {
              var key2 = this._pointKey(tests[i]);
              if (connected[key2] == null && this._freeSpace(tests[i][0], tests[i][1], value)) {
                connected[key2] = tests[i];
                if (!keepNotConnected) {
                  delete notConnected[key2];
                }
                stack.push(tests[i]);
              }
            }
          }
        };
        _proto27._tunnelToConnected = function _tunnelToConnected(to, from, connected, notConnected, value, connectionCallback) {
          var a2, b;
          if (from[0] < to[0]) {
            a2 = from;
            b = to;
          } else {
            a2 = to;
            b = from;
          }
          for (var xx = a2[0]; xx <= b[0]; xx++) {
            this._map[xx][a2[1]] = value;
            var p2 = [xx, a2[1]];
            var pkey = this._pointKey(p2);
            connected[pkey] = p2;
            delete notConnected[pkey];
          }
          if (connectionCallback && a2[0] < b[0]) {
            connectionCallback(a2, [b[0], a2[1]]);
          }
          var x2 = b[0];
          if (from[1] < to[1]) {
            a2 = from;
            b = to;
          } else {
            a2 = to;
            b = from;
          }
          for (var yy = a2[1]; yy < b[1]; yy++) {
            this._map[x2][yy] = value;
            var _p2 = [x2, yy];
            var _pkey = this._pointKey(_p2);
            connected[_pkey] = _p2;
            delete notConnected[_pkey];
          }
          if (connectionCallback && a2[1] < b[1]) {
            connectionCallback([b[0], a2[1]], [b[0], b[1]]);
          }
        };
        _proto27._tunnelToConnected6 = function _tunnelToConnected6(to, from, connected, notConnected, value, connectionCallback) {
          var a2, b;
          if (from[0] < to[0]) {
            a2 = from;
            b = to;
          } else {
            a2 = to;
            b = from;
          }
          var xx = a2[0];
          var yy = a2[1];
          while (!(xx == b[0] && yy == b[1])) {
            var stepWidth = 2;
            if (yy < b[1]) {
              yy++;
              stepWidth = 1;
            } else if (yy > b[1]) {
              yy--;
              stepWidth = 1;
            }
            if (xx < b[0]) {
              xx += stepWidth;
            } else if (xx > b[0]) {
              xx -= stepWidth;
            } else if (b[1] % 2) {
              xx -= stepWidth;
            } else {
              xx += stepWidth;
            }
            this._map[xx][yy] = value;
            var p2 = [xx, yy];
            var pkey = this._pointKey(p2);
            connected[pkey] = p2;
            delete notConnected[pkey];
          }
          if (connectionCallback) {
            connectionCallback(from, to);
          }
        };
        _proto27._freeSpace = function _freeSpace(x2, y, value) {
          return x2 >= 0 && x2 < this._width && y >= 0 && y < this._height && this._map[x2][y] == value;
        };
        _proto27._pointKey = function _pointKey(p2) {
          return p2[0] + "." + p2[1];
        };
        return Cellular2;
      }(Map2);
      var FEATURES = {
        "room": Room,
        "corridor": Corridor
      };
      var Digger = /* @__PURE__ */ function(_Dungeon2) {
        _inheritsLoose(Digger2, _Dungeon2);
        function Digger2(width, height, options) {
          var _this15;
          if (options === void 0) {
            options = {};
          }
          _this15 = _Dungeon2.call(this, width, height) || this;
          _this15._options = Object.assign({
            roomWidth: [3, 9],
            roomHeight: [3, 5],
            corridorLength: [3, 10],
            dugPercentage: 0.2,
            timeLimit: 1e3
            /* we stop after this much time has passed (msec) */
          }, options);
          _this15._features = {
            "room": 4,
            "corridor": 4
          };
          _this15._map = [];
          _this15._featureAttempts = 20;
          _this15._walls = {};
          _this15._dug = 0;
          _this15._digCallback = _this15._digCallback.bind(_assertThisInitialized(_this15));
          _this15._canBeDugCallback = _this15._canBeDugCallback.bind(_assertThisInitialized(_this15));
          _this15._isWallCallback = _this15._isWallCallback.bind(_assertThisInitialized(_this15));
          _this15._priorityWallCallback = _this15._priorityWallCallback.bind(_assertThisInitialized(_this15));
          return _this15;
        }
        var _proto28 = Digger2.prototype;
        _proto28.create = function create(callback) {
          this._rooms = [];
          this._corridors = [];
          this._map = this._fillMap(1);
          this._walls = {};
          this._dug = 0;
          var area = (this._width - 2) * (this._height - 2);
          this._firstRoom();
          var t1 = Date.now();
          var priorityWalls;
          do {
            priorityWalls = 0;
            var t2 = Date.now();
            if (t2 - t1 > this._options.timeLimit) {
              break;
            }
            var wall = this._findWall();
            if (!wall) {
              break;
            }
            var parts = wall.split(",");
            var x2 = parseInt(parts[0]);
            var y = parseInt(parts[1]);
            var dir = this._getDiggingDirection(x2, y);
            if (!dir) {
              continue;
            }
            var featureAttempts = 0;
            do {
              featureAttempts++;
              if (this._tryFeature(x2, y, dir[0], dir[1])) {
                this._removeSurroundingWalls(x2, y);
                this._removeSurroundingWalls(x2 - dir[0], y - dir[1]);
                break;
              }
            } while (featureAttempts < this._featureAttempts);
            for (var id in this._walls) {
              if (this._walls[id] > 1) {
                priorityWalls++;
              }
            }
          } while (this._dug / area < this._options.dugPercentage || priorityWalls);
          this._addDoors();
          if (callback) {
            for (var i = 0; i < this._width; i++) {
              for (var j2 = 0; j2 < this._height; j2++) {
                callback(i, j2, this._map[i][j2]);
              }
            }
          }
          this._walls = {};
          this._map = [];
          return this;
        };
        _proto28._digCallback = function _digCallback(x2, y, value) {
          if (value == 0 || value == 2) {
            this._map[x2][y] = 0;
            this._dug++;
          } else {
            this._walls[x2 + "," + y] = 1;
          }
        };
        _proto28._isWallCallback = function _isWallCallback(x2, y) {
          if (x2 < 0 || y < 0 || x2 >= this._width || y >= this._height) {
            return false;
          }
          return this._map[x2][y] == 1;
        };
        _proto28._canBeDugCallback = function _canBeDugCallback(x2, y) {
          if (x2 < 1 || y < 1 || x2 + 1 >= this._width || y + 1 >= this._height) {
            return false;
          }
          return this._map[x2][y] == 1;
        };
        _proto28._priorityWallCallback = function _priorityWallCallback(x2, y) {
          this._walls[x2 + "," + y] = 2;
        };
        _proto28._firstRoom = function _firstRoom() {
          var cx = Math.floor(this._width / 2);
          var cy = Math.floor(this._height / 2);
          var room = Room.createRandomCenter(cx, cy, this._options);
          this._rooms.push(room);
          room.create(this._digCallback);
        };
        _proto28._findWall = function _findWall() {
          var prio1 = [];
          var prio2 = [];
          for (var _id2 in this._walls) {
            var prio = this._walls[_id2];
            if (prio == 2) {
              prio2.push(_id2);
            } else {
              prio1.push(_id2);
            }
          }
          var arr = prio2.length ? prio2 : prio1;
          if (!arr.length) {
            return null;
          }
          var id = RNG$1.getItem(arr.sort());
          delete this._walls[id];
          return id;
        };
        _proto28._tryFeature = function _tryFeature(x2, y, dx, dy) {
          var featureName = RNG$1.getWeightedValue(this._features);
          var ctor = FEATURES[featureName];
          var feature = ctor.createRandomAt(x2, y, dx, dy, this._options);
          if (!feature.isValid(this._isWallCallback, this._canBeDugCallback)) {
            return false;
          }
          feature.create(this._digCallback);
          if (feature instanceof Room) {
            this._rooms.push(feature);
          }
          if (feature instanceof Corridor) {
            feature.createPriorityWalls(this._priorityWallCallback);
            this._corridors.push(feature);
          }
          return true;
        };
        _proto28._removeSurroundingWalls = function _removeSurroundingWalls(cx, cy) {
          var deltas = DIRS2[4];
          for (var i = 0; i < deltas.length; i++) {
            var delta = deltas[i];
            var x2 = cx + delta[0];
            var y = cy + delta[1];
            delete this._walls[x2 + "," + y];
            x2 = cx + 2 * delta[0];
            y = cy + 2 * delta[1];
            delete this._walls[x2 + "," + y];
          }
        };
        _proto28._getDiggingDirection = function _getDiggingDirection(cx, cy) {
          if (cx <= 0 || cy <= 0 || cx >= this._width - 1 || cy >= this._height - 1) {
            return null;
          }
          var result = null;
          var deltas = DIRS2[4];
          for (var i = 0; i < deltas.length; i++) {
            var delta = deltas[i];
            var x2 = cx + delta[0];
            var y = cy + delta[1];
            if (!this._map[x2][y]) {
              if (result) {
                return null;
              }
              result = delta;
            }
          }
          if (!result) {
            return null;
          }
          return [-result[0], -result[1]];
        };
        _proto28._addDoors = function _addDoors() {
          var data = this._map;
          function isWallCallback(x2, y) {
            return data[x2][y] == 1;
          }
          for (var i = 0; i < this._rooms.length; i++) {
            var room = this._rooms[i];
            room.clearDoors();
            room.addDoors(isWallCallback);
          }
        };
        return Digger2;
      }(Dungeon);
      function addToList(i, L, R) {
        R[L[i + 1]] = R[i];
        L[R[i]] = L[i + 1];
        R[i] = i + 1;
        L[i + 1] = i;
      }
      function removeFromList(i, L, R) {
        R[L[i]] = R[i];
        L[R[i]] = L[i];
        R[i] = i;
        L[i] = i;
      }
      var EllerMaze = /* @__PURE__ */ function(_Map4) {
        _inheritsLoose(EllerMaze2, _Map4);
        function EllerMaze2() {
          return _Map4.apply(this, arguments) || this;
        }
        var _proto29 = EllerMaze2.prototype;
        _proto29.create = function create(callback) {
          var map = this._fillMap(1);
          var w = Math.ceil((this._width - 2) / 2);
          var rand = 9 / 24;
          var L = [];
          var R = [];
          for (var i = 0; i < w; i++) {
            L.push(i);
            R.push(i);
          }
          L.push(w - 1);
          var j2;
          for (j2 = 1; j2 + 3 < this._height; j2 += 2) {
            for (var _i4 = 0; _i4 < w; _i4++) {
              var x2 = 2 * _i4 + 1;
              var y = j2;
              map[x2][y] = 0;
              if (_i4 != L[_i4 + 1] && RNG$1.getUniform() > rand) {
                addToList(_i4, L, R);
                map[x2 + 1][y] = 0;
              }
              if (_i4 != L[_i4] && RNG$1.getUniform() > rand) {
                removeFromList(_i4, L, R);
              } else {
                map[x2][y + 1] = 0;
              }
            }
          }
          for (var _i5 = 0; _i5 < w; _i5++) {
            var _x2 = 2 * _i5 + 1;
            var _y2 = j2;
            map[_x2][_y2] = 0;
            if (_i5 != L[_i5 + 1] && (_i5 == L[_i5] || RNG$1.getUniform() > rand)) {
              addToList(_i5, L, R);
              map[_x2 + 1][_y2] = 0;
            }
            removeFromList(_i5, L, R);
          }
          for (var _i6 = 0; _i6 < this._width; _i6++) {
            for (var _j = 0; _j < this._height; _j++) {
              callback(_i6, _j, map[_i6][_j]);
            }
          }
          return this;
        };
        return EllerMaze2;
      }(Map2);
      var DividedMaze = /* @__PURE__ */ function(_Map5) {
        _inheritsLoose(DividedMaze2, _Map5);
        function DividedMaze2() {
          var _this16;
          _this16 = _Map5.apply(this, arguments) || this;
          _this16._stack = [];
          _this16._map = [];
          return _this16;
        }
        var _proto30 = DividedMaze2.prototype;
        _proto30.create = function create(callback) {
          var w = this._width;
          var h = this._height;
          this._map = [];
          for (var i = 0; i < w; i++) {
            this._map.push([]);
            for (var j2 = 0; j2 < h; j2++) {
              var border = i == 0 || j2 == 0 || i + 1 == w || j2 + 1 == h;
              this._map[i].push(border ? 1 : 0);
            }
          }
          this._stack = [[1, 1, w - 2, h - 2]];
          this._process();
          for (var _i7 = 0; _i7 < w; _i7++) {
            for (var _j2 = 0; _j2 < h; _j2++) {
              callback(_i7, _j2, this._map[_i7][_j2]);
            }
          }
          this._map = [];
          return this;
        };
        _proto30._process = function _process() {
          while (this._stack.length) {
            var room = this._stack.shift();
            this._partitionRoom(room);
          }
        };
        _proto30._partitionRoom = function _partitionRoom(room) {
          var availX = [];
          var availY = [];
          for (var i = room[0] + 1; i < room[2]; i++) {
            var top = this._map[i][room[1] - 1];
            var bottom = this._map[i][room[3] + 1];
            if (top && bottom && !(i % 2)) {
              availX.push(i);
            }
          }
          for (var j2 = room[1] + 1; j2 < room[3]; j2++) {
            var left = this._map[room[0] - 1][j2];
            var right = this._map[room[2] + 1][j2];
            if (left && right && !(j2 % 2)) {
              availY.push(j2);
            }
          }
          if (!availX.length || !availY.length) {
            return;
          }
          var x2 = RNG$1.getItem(availX);
          var y = RNG$1.getItem(availY);
          this._map[x2][y] = 1;
          var walls = [];
          var w = [];
          walls.push(w);
          for (var _i8 = room[0]; _i8 < x2; _i8++) {
            this._map[_i8][y] = 1;
            if (_i8 % 2) w.push([_i8, y]);
          }
          w = [];
          walls.push(w);
          for (var _i9 = x2 + 1; _i9 <= room[2]; _i9++) {
            this._map[_i9][y] = 1;
            if (_i9 % 2) w.push([_i9, y]);
          }
          w = [];
          walls.push(w);
          for (var _j3 = room[1]; _j3 < y; _j3++) {
            this._map[x2][_j3] = 1;
            if (_j3 % 2) w.push([x2, _j3]);
          }
          w = [];
          walls.push(w);
          for (var _j4 = y + 1; _j4 <= room[3]; _j4++) {
            this._map[x2][_j4] = 1;
            if (_j4 % 2) w.push([x2, _j4]);
          }
          var solid = RNG$1.getItem(walls);
          for (var _i10 = 0; _i10 < walls.length; _i10++) {
            var _w = walls[_i10];
            if (_w == solid) {
              continue;
            }
            var hole = RNG$1.getItem(_w);
            this._map[hole[0]][hole[1]] = 0;
          }
          this._stack.push([room[0], room[1], x2 - 1, y - 1]);
          this._stack.push([x2 + 1, room[1], room[2], y - 1]);
          this._stack.push([room[0], y + 1, x2 - 1, room[3]]);
          this._stack.push([x2 + 1, y + 1, room[2], room[3]]);
        };
        return DividedMaze2;
      }(Map2);
      var IceyMaze = /* @__PURE__ */ function(_Map6) {
        _inheritsLoose(IceyMaze2, _Map6);
        function IceyMaze2(width, height, regularity) {
          var _this17;
          if (regularity === void 0) {
            regularity = 0;
          }
          _this17 = _Map6.call(this, width, height) || this;
          _this17._regularity = regularity;
          _this17._map = [];
          return _this17;
        }
        var _proto31 = IceyMaze2.prototype;
        _proto31.create = function create(callback) {
          var width = this._width;
          var height = this._height;
          var map = this._fillMap(1);
          width -= width % 2 ? 1 : 2;
          height -= height % 2 ? 1 : 2;
          var cx = 0;
          var cy = 0;
          var nx = 0;
          var ny = 0;
          var done = 0;
          var blocked = false;
          var dirs = [[0, 0], [0, 0], [0, 0], [0, 0]];
          do {
            cx = 1 + 2 * Math.floor(RNG$1.getUniform() * (width - 1) / 2);
            cy = 1 + 2 * Math.floor(RNG$1.getUniform() * (height - 1) / 2);
            if (!done) {
              map[cx][cy] = 0;
            }
            if (!map[cx][cy]) {
              this._randomize(dirs);
              do {
                if (Math.floor(RNG$1.getUniform() * (this._regularity + 1)) == 0) {
                  this._randomize(dirs);
                }
                blocked = true;
                for (var i = 0; i < 4; i++) {
                  nx = cx + dirs[i][0] * 2;
                  ny = cy + dirs[i][1] * 2;
                  if (this._isFree(map, nx, ny, width, height)) {
                    map[nx][ny] = 0;
                    map[cx + dirs[i][0]][cy + dirs[i][1]] = 0;
                    cx = nx;
                    cy = ny;
                    blocked = false;
                    done++;
                    break;
                  }
                }
              } while (!blocked);
            }
          } while (done + 1 < width * height / 4);
          for (var _i11 = 0; _i11 < this._width; _i11++) {
            for (var j2 = 0; j2 < this._height; j2++) {
              callback(_i11, j2, map[_i11][j2]);
            }
          }
          this._map = [];
          return this;
        };
        _proto31._randomize = function _randomize(dirs) {
          for (var i = 0; i < 4; i++) {
            dirs[i][0] = 0;
            dirs[i][1] = 0;
          }
          switch (Math.floor(RNG$1.getUniform() * 4)) {
            case 0:
              dirs[0][0] = -1;
              dirs[1][0] = 1;
              dirs[2][1] = -1;
              dirs[3][1] = 1;
              break;
            case 1:
              dirs[3][0] = -1;
              dirs[2][0] = 1;
              dirs[1][1] = -1;
              dirs[0][1] = 1;
              break;
            case 2:
              dirs[2][0] = -1;
              dirs[3][0] = 1;
              dirs[0][1] = -1;
              dirs[1][1] = 1;
              break;
            case 3:
              dirs[1][0] = -1;
              dirs[0][0] = 1;
              dirs[3][1] = -1;
              dirs[2][1] = 1;
              break;
          }
        };
        _proto31._isFree = function _isFree(map, x2, y, width, height) {
          if (x2 < 1 || y < 1 || x2 >= width || y >= height) {
            return false;
          }
          return map[x2][y];
        };
        return IceyMaze2;
      }(Map2);
      var Rogue = /* @__PURE__ */ function(_Map7) {
        _inheritsLoose(Rogue2, _Map7);
        function Rogue2(width, height, options) {
          var _this18;
          _this18 = _Map7.call(this, width, height) || this;
          _this18.map = [];
          _this18.rooms = [];
          _this18.connectedCells = [];
          options = Object.assign({
            cellWidth: 3,
            cellHeight: 3
            //     ie. as an array with min-max values for each direction....
          }, options);
          if (!options.hasOwnProperty("roomWidth")) {
            options["roomWidth"] = _this18._calculateRoomSize(_this18._width, options["cellWidth"]);
          }
          if (!options.hasOwnProperty("roomHeight")) {
            options["roomHeight"] = _this18._calculateRoomSize(_this18._height, options["cellHeight"]);
          }
          _this18._options = options;
          return _this18;
        }
        var _proto32 = Rogue2.prototype;
        _proto32.create = function create(callback) {
          this.map = this._fillMap(1);
          this.rooms = [];
          this.connectedCells = [];
          this._initRooms();
          this._connectRooms();
          this._connectUnconnectedRooms();
          this._createRandomRoomConnections();
          this._createRooms();
          this._createCorridors();
          if (callback) {
            for (var i = 0; i < this._width; i++) {
              for (var j2 = 0; j2 < this._height; j2++) {
                callback(i, j2, this.map[i][j2]);
              }
            }
          }
          return this;
        };
        _proto32._calculateRoomSize = function _calculateRoomSize(size, cell) {
          var max = Math.floor(size / cell * 0.8);
          var min = Math.floor(size / cell * 0.25);
          if (min < 2) {
            min = 2;
          }
          if (max < 2) {
            max = 2;
          }
          return [min, max];
        };
        _proto32._initRooms = function _initRooms() {
          for (var i = 0; i < this._options.cellWidth; i++) {
            this.rooms.push([]);
            for (var j2 = 0; j2 < this._options.cellHeight; j2++) {
              this.rooms[i].push({
                "x": 0,
                "y": 0,
                "width": 0,
                "height": 0,
                "connections": [],
                "cellx": i,
                "celly": j2
              });
            }
          }
        };
        _proto32._connectRooms = function _connectRooms() {
          var cgx = RNG$1.getUniformInt(0, this._options.cellWidth - 1);
          var cgy = RNG$1.getUniformInt(0, this._options.cellHeight - 1);
          var idx;
          var ncgx;
          var ncgy;
          var found = false;
          var room;
          var otherRoom;
          var dirToCheck;
          do {
            dirToCheck = [0, 2, 4, 6];
            dirToCheck = RNG$1.shuffle(dirToCheck);
            do {
              found = false;
              idx = dirToCheck.pop();
              ncgx = cgx + DIRS2[8][idx][0];
              ncgy = cgy + DIRS2[8][idx][1];
              if (ncgx < 0 || ncgx >= this._options.cellWidth) {
                continue;
              }
              if (ncgy < 0 || ncgy >= this._options.cellHeight) {
                continue;
              }
              room = this.rooms[cgx][cgy];
              if (room["connections"].length > 0) {
                if (room["connections"][0][0] == ncgx && room["connections"][0][1] == ncgy) {
                  break;
                }
              }
              otherRoom = this.rooms[ncgx][ncgy];
              if (otherRoom["connections"].length == 0) {
                otherRoom["connections"].push([cgx, cgy]);
                this.connectedCells.push([ncgx, ncgy]);
                cgx = ncgx;
                cgy = ncgy;
                found = true;
              }
            } while (dirToCheck.length > 0 && found == false);
          } while (dirToCheck.length > 0);
        };
        _proto32._connectUnconnectedRooms = function _connectUnconnectedRooms() {
          var cw = this._options.cellWidth;
          var ch = this._options.cellHeight;
          this.connectedCells = RNG$1.shuffle(this.connectedCells);
          var room;
          var otherRoom;
          var validRoom;
          for (var i = 0; i < this._options.cellWidth; i++) {
            for (var j2 = 0; j2 < this._options.cellHeight; j2++) {
              room = this.rooms[i][j2];
              if (room["connections"].length == 0) {
                var directions = [0, 2, 4, 6];
                directions = RNG$1.shuffle(directions);
                validRoom = false;
                do {
                  var dirIdx = directions.pop();
                  var newI = i + DIRS2[8][dirIdx][0];
                  var newJ = j2 + DIRS2[8][dirIdx][1];
                  if (newI < 0 || newI >= cw || newJ < 0 || newJ >= ch) {
                    continue;
                  }
                  otherRoom = this.rooms[newI][newJ];
                  validRoom = true;
                  if (otherRoom["connections"].length == 0) {
                    break;
                  }
                  for (var k = 0; k < otherRoom["connections"].length; k++) {
                    if (otherRoom["connections"][k][0] == i && otherRoom["connections"][k][1] == j2) {
                      validRoom = false;
                      break;
                    }
                  }
                  if (validRoom) {
                    break;
                  }
                } while (directions.length);
                if (validRoom) {
                  room["connections"].push([otherRoom["cellx"], otherRoom["celly"]]);
                } else {
                  console.log("-- Unable to connect room.");
                }
              }
            }
          }
        };
        _proto32._createRandomRoomConnections = function _createRandomRoomConnections() {
        };
        _proto32._createRooms = function _createRooms() {
          var w = this._width;
          var h = this._height;
          var cw = this._options.cellWidth;
          var ch = this._options.cellHeight;
          var cwp = Math.floor(this._width / cw);
          var chp = Math.floor(this._height / ch);
          var roomw;
          var roomh;
          var roomWidth = this._options["roomWidth"];
          var roomHeight = this._options["roomHeight"];
          var sx;
          var sy;
          var otherRoom;
          for (var i = 0; i < cw; i++) {
            for (var j2 = 0; j2 < ch; j2++) {
              sx = cwp * i;
              sy = chp * j2;
              if (sx == 0) {
                sx = 1;
              }
              if (sy == 0) {
                sy = 1;
              }
              roomw = RNG$1.getUniformInt(roomWidth[0], roomWidth[1]);
              roomh = RNG$1.getUniformInt(roomHeight[0], roomHeight[1]);
              if (j2 > 0) {
                otherRoom = this.rooms[i][j2 - 1];
                while (sy - (otherRoom["y"] + otherRoom["height"]) < 3) {
                  sy++;
                }
              }
              if (i > 0) {
                otherRoom = this.rooms[i - 1][j2];
                while (sx - (otherRoom["x"] + otherRoom["width"]) < 3) {
                  sx++;
                }
              }
              var sxOffset = Math.round(RNG$1.getUniformInt(0, cwp - roomw) / 2);
              var syOffset = Math.round(RNG$1.getUniformInt(0, chp - roomh) / 2);
              while (sx + sxOffset + roomw >= w) {
                if (sxOffset) {
                  sxOffset--;
                } else {
                  roomw--;
                }
              }
              while (sy + syOffset + roomh >= h) {
                if (syOffset) {
                  syOffset--;
                } else {
                  roomh--;
                }
              }
              sx = sx + sxOffset;
              sy = sy + syOffset;
              this.rooms[i][j2]["x"] = sx;
              this.rooms[i][j2]["y"] = sy;
              this.rooms[i][j2]["width"] = roomw;
              this.rooms[i][j2]["height"] = roomh;
              for (var ii = sx; ii < sx + roomw; ii++) {
                for (var jj = sy; jj < sy + roomh; jj++) {
                  this.map[ii][jj] = 0;
                }
              }
            }
          }
        };
        _proto32._getWallPosition = function _getWallPosition(aRoom, aDirection) {
          var rx;
          var ry;
          var door;
          if (aDirection == 1 || aDirection == 3) {
            rx = RNG$1.getUniformInt(aRoom["x"] + 1, aRoom["x"] + aRoom["width"] - 2);
            if (aDirection == 1) {
              ry = aRoom["y"] - 2;
              door = ry + 1;
            } else {
              ry = aRoom["y"] + aRoom["height"] + 1;
              door = ry - 1;
            }
            this.map[rx][door] = 0;
          } else {
            ry = RNG$1.getUniformInt(aRoom["y"] + 1, aRoom["y"] + aRoom["height"] - 2);
            if (aDirection == 2) {
              rx = aRoom["x"] + aRoom["width"] + 1;
              door = rx - 1;
            } else {
              rx = aRoom["x"] - 2;
              door = rx + 1;
            }
            this.map[door][ry] = 0;
          }
          return [rx, ry];
        };
        _proto32._drawCorridor = function _drawCorridor(startPosition, endPosition) {
          var xOffset = endPosition[0] - startPosition[0];
          var yOffset = endPosition[1] - startPosition[1];
          var xpos = startPosition[0];
          var ypos = startPosition[1];
          var tempDist;
          var xDir;
          var yDir;
          var move;
          var moves = [];
          var xAbs = Math.abs(xOffset);
          var yAbs = Math.abs(yOffset);
          var percent = RNG$1.getUniform();
          var firstHalf = percent;
          var secondHalf = 1 - percent;
          xDir = xOffset > 0 ? 2 : 6;
          yDir = yOffset > 0 ? 4 : 0;
          if (xAbs < yAbs) {
            tempDist = Math.ceil(yAbs * firstHalf);
            moves.push([yDir, tempDist]);
            moves.push([xDir, xAbs]);
            tempDist = Math.floor(yAbs * secondHalf);
            moves.push([yDir, tempDist]);
          } else {
            tempDist = Math.ceil(xAbs * firstHalf);
            moves.push([xDir, tempDist]);
            moves.push([yDir, yAbs]);
            tempDist = Math.floor(xAbs * secondHalf);
            moves.push([xDir, tempDist]);
          }
          this.map[xpos][ypos] = 0;
          while (moves.length > 0) {
            move = moves.pop();
            while (move[1] > 0) {
              xpos += DIRS2[8][move[0]][0];
              ypos += DIRS2[8][move[0]][1];
              this.map[xpos][ypos] = 0;
              move[1] = move[1] - 1;
            }
          }
        };
        _proto32._createCorridors = function _createCorridors() {
          var cw = this._options.cellWidth;
          var ch = this._options.cellHeight;
          var room;
          var connection;
          var otherRoom;
          var wall;
          var otherWall;
          for (var i = 0; i < cw; i++) {
            for (var j2 = 0; j2 < ch; j2++) {
              room = this.rooms[i][j2];
              for (var k = 0; k < room["connections"].length; k++) {
                connection = room["connections"][k];
                otherRoom = this.rooms[connection[0]][connection[1]];
                if (otherRoom["cellx"] > room["cellx"]) {
                  wall = 2;
                  otherWall = 4;
                } else if (otherRoom["cellx"] < room["cellx"]) {
                  wall = 4;
                  otherWall = 2;
                } else if (otherRoom["celly"] > room["celly"]) {
                  wall = 3;
                  otherWall = 1;
                } else {
                  wall = 1;
                  otherWall = 3;
                }
                this._drawCorridor(this._getWallPosition(room, wall), this._getWallPosition(otherRoom, otherWall));
              }
            }
          }
        };
        return Rogue2;
      }(Map2);
      var index$2 = {
        Arena,
        Uniform,
        Cellular,
        Digger,
        EllerMaze,
        DividedMaze,
        IceyMaze,
        Rogue
      };
      var Noise = function Noise2() {
      };
      var F2 = 0.5 * (Math.sqrt(3) - 1);
      var G23 = (3 - Math.sqrt(3)) / 6;
      var Simplex = /* @__PURE__ */ function(_Noise) {
        _inheritsLoose(Simplex2, _Noise);
        function Simplex2(gradients) {
          var _this19;
          if (gradients === void 0) {
            gradients = 256;
          }
          _this19 = _Noise.call(this) || this;
          _this19._gradients = [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]];
          var permutations = [];
          for (var i = 0; i < gradients; i++) {
            permutations.push(i);
          }
          permutations = RNG$1.shuffle(permutations);
          _this19._perms = [];
          _this19._indexes = [];
          for (var _i12 = 0; _i12 < 2 * gradients; _i12++) {
            _this19._perms.push(permutations[_i12 % gradients]);
            _this19._indexes.push(_this19._perms[_i12] % _this19._gradients.length);
          }
          return _this19;
        }
        var _proto33 = Simplex2.prototype;
        _proto33.get = function get(xin, yin) {
          var perms = this._perms;
          var indexes = this._indexes;
          var count = perms.length / 2;
          var n0 = 0, n1 = 0, n2 = 0, gi;
          var s = (xin + yin) * F2;
          var i = Math.floor(xin + s);
          var j2 = Math.floor(yin + s);
          var t = (i + j2) * G23;
          var X0 = i - t;
          var Y0 = j2 - t;
          var x0 = xin - X0;
          var y0 = yin - Y0;
          var i1, j1;
          if (x0 > y0) {
            i1 = 1;
            j1 = 0;
          } else {
            i1 = 0;
            j1 = 1;
          }
          var x1 = x0 - i1 + G23;
          var y1 = y0 - j1 + G23;
          var x2 = x0 - 1 + 2 * G23;
          var y2 = y0 - 1 + 2 * G23;
          var ii = mod(i, count);
          var jj = mod(j2, count);
          var t0 = 0.5 - x0 * x0 - y0 * y0;
          if (t0 >= 0) {
            t0 *= t0;
            gi = indexes[ii + perms[jj]];
            var grad = this._gradients[gi];
            n0 = t0 * t0 * (grad[0] * x0 + grad[1] * y0);
          }
          var t1 = 0.5 - x1 * x1 - y1 * y1;
          if (t1 >= 0) {
            t1 *= t1;
            gi = indexes[ii + i1 + perms[jj + j1]];
            var _grad = this._gradients[gi];
            n1 = t1 * t1 * (_grad[0] * x1 + _grad[1] * y1);
          }
          var t2 = 0.5 - x2 * x2 - y2 * y2;
          if (t2 >= 0) {
            t2 *= t2;
            gi = indexes[ii + 1 + perms[jj + 1]];
            var _grad2 = this._gradients[gi];
            n2 = t2 * t2 * (_grad2[0] * x2 + _grad2[1] * y2);
          }
          return 70 * (n0 + n1 + n2);
        };
        return Simplex2;
      }(Noise);
      var index$1 = {
        Simplex
      };
      var Path = /* @__PURE__ */ function() {
        function Path2(toX, toY, passableCallback, options) {
          if (options === void 0) {
            options = {};
          }
          this._toX = toX;
          this._toY = toY;
          this._passableCallback = passableCallback;
          this._options = Object.assign({
            topology: 8
          }, options);
          this._dirs = DIRS2[this._options.topology];
          if (this._options.topology == 8) {
            this._dirs = [this._dirs[0], this._dirs[2], this._dirs[4], this._dirs[6], this._dirs[1], this._dirs[3], this._dirs[5], this._dirs[7]];
          }
        }
        var _proto34 = Path2.prototype;
        _proto34._getNeighbors = function _getNeighbors(cx, cy) {
          var result = [];
          for (var i = 0; i < this._dirs.length; i++) {
            var dir = this._dirs[i];
            var x2 = cx + dir[0];
            var y = cy + dir[1];
            if (!this._passableCallback(x2, y)) {
              continue;
            }
            result.push([x2, y]);
          }
          return result;
        };
        return Path2;
      }();
      var Dijkstra = /* @__PURE__ */ function(_Path) {
        _inheritsLoose(Dijkstra2, _Path);
        function Dijkstra2(toX, toY, passableCallback, options) {
          var _this20;
          _this20 = _Path.call(this, toX, toY, passableCallback, options) || this;
          _this20._computed = {};
          _this20._todo = [];
          _this20._add(toX, toY, null);
          return _this20;
        }
        var _proto35 = Dijkstra2.prototype;
        _proto35.compute = function compute(fromX, fromY, callback) {
          var key2 = fromX + "," + fromY;
          if (!(key2 in this._computed)) {
            this._compute(fromX, fromY);
          }
          if (!(key2 in this._computed)) {
            return;
          }
          var item = this._computed[key2];
          while (item) {
            callback(item.x, item.y);
            item = item.prev;
          }
        };
        _proto35._compute = function _compute(fromX, fromY) {
          while (this._todo.length) {
            var item = this._todo.shift();
            if (item.x == fromX && item.y == fromY) {
              return;
            }
            var neighbors2 = this._getNeighbors(item.x, item.y);
            for (var i = 0; i < neighbors2.length; i++) {
              var neighbor = neighbors2[i];
              var x2 = neighbor[0];
              var y = neighbor[1];
              var id = x2 + "," + y;
              if (id in this._computed) {
                continue;
              }
              this._add(x2, y, item);
            }
          }
        };
        _proto35._add = function _add(x2, y, prev) {
          var obj = {
            x: x2,
            y,
            prev
          };
          this._computed[x2 + "," + y] = obj;
          this._todo.push(obj);
        };
        return Dijkstra2;
      }(Path);
      var AStar = /* @__PURE__ */ function(_Path2) {
        _inheritsLoose(AStar2, _Path2);
        function AStar2(toX, toY, passableCallback, options) {
          var _this21;
          if (options === void 0) {
            options = {};
          }
          _this21 = _Path2.call(this, toX, toY, passableCallback, options) || this;
          _this21._todo = [];
          _this21._done = {};
          return _this21;
        }
        var _proto36 = AStar2.prototype;
        _proto36.compute = function compute(fromX, fromY, callback) {
          this._todo = [];
          this._done = {};
          this._fromX = fromX;
          this._fromY = fromY;
          this._add(this._toX, this._toY, null);
          while (this._todo.length) {
            var _item = this._todo.shift();
            var id = _item.x + "," + _item.y;
            if (id in this._done) {
              continue;
            }
            this._done[id] = _item;
            if (_item.x == fromX && _item.y == fromY) {
              break;
            }
            var neighbors2 = this._getNeighbors(_item.x, _item.y);
            for (var i = 0; i < neighbors2.length; i++) {
              var neighbor = neighbors2[i];
              var x2 = neighbor[0];
              var y = neighbor[1];
              var _id3 = x2 + "," + y;
              if (_id3 in this._done) {
                continue;
              }
              this._add(x2, y, _item);
            }
          }
          var item = this._done[fromX + "," + fromY];
          if (!item) {
            return;
          }
          while (item) {
            callback(item.x, item.y);
            item = item.prev;
          }
        };
        _proto36._add = function _add(x2, y, prev) {
          var h = this._distance(x2, y);
          var obj = {
            x: x2,
            y,
            prev,
            g: prev ? prev.g + 1 : 0,
            h
          };
          var f = obj.g + obj.h;
          for (var i = 0; i < this._todo.length; i++) {
            var item = this._todo[i];
            var itemF = item.g + item.h;
            if (f < itemF || f == itemF && h < item.h) {
              this._todo.splice(i, 0, obj);
              return;
            }
          }
          this._todo.push(obj);
        };
        _proto36._distance = function _distance(x2, y) {
          switch (this._options.topology) {
            case 4:
              return Math.abs(x2 - this._fromX) + Math.abs(y - this._fromY);
            case 6:
              var dx = Math.abs(x2 - this._fromX);
              var dy = Math.abs(y - this._fromY);
              return dy + Math.max(0, (dx - dy) / 2);
            case 8:
              return Math.max(Math.abs(x2 - this._fromX), Math.abs(y - this._fromY));
          }
        };
        return AStar2;
      }(Path);
      var index = {
        Dijkstra,
        AStar
      };
      var Engine = /* @__PURE__ */ function() {
        function Engine2(scheduler) {
          this._scheduler = scheduler;
          this._lock = 1;
        }
        var _proto37 = Engine2.prototype;
        _proto37.start = function start() {
          return this.unlock();
        };
        _proto37.lock = function lock() {
          this._lock++;
          return this;
        };
        _proto37.unlock = function unlock() {
          if (!this._lock) {
            throw new Error("Cannot unlock unlocked engine");
          }
          this._lock--;
          while (!this._lock) {
            var actor = this._scheduler.next();
            if (!actor) {
              return this.lock();
            }
            var result = actor.act();
            if (result && result.then) {
              this.lock();
              result.then(this.unlock.bind(this));
            }
          }
          return this;
        };
        return Engine2;
      }();
      var Lighting = /* @__PURE__ */ function() {
        function Lighting2(reflectivityCallback, options) {
          if (options === void 0) {
            options = {};
          }
          this._reflectivityCallback = reflectivityCallback;
          this._options = {};
          options = Object.assign({
            passes: 1,
            emissionThreshold: 100,
            range: 10
          }, options);
          this._lights = {};
          this._reflectivityCache = {};
          this._fovCache = {};
          this.setOptions(options);
        }
        var _proto38 = Lighting2.prototype;
        _proto38.setOptions = function setOptions(options) {
          Object.assign(this._options, options);
          if (options && options.range) {
            this.reset();
          }
          return this;
        };
        _proto38.setFOV = function setFOV(fov) {
          this._fov = fov;
          this._fovCache = {};
          return this;
        };
        _proto38.setLight = function setLight(x2, y, color$1) {
          var key2 = x2 + "," + y;
          if (color$1) {
            this._lights[key2] = typeof color$1 == "string" ? fromString(color$1) : color$1;
          } else {
            delete this._lights[key2];
          }
          return this;
        };
        _proto38.clearLights = function clearLights() {
          this._lights = {};
        };
        _proto38.reset = function reset() {
          this._reflectivityCache = {};
          this._fovCache = {};
          return this;
        };
        _proto38.compute = function compute(lightingCallback) {
          var doneCells = {};
          var emittingCells = {};
          var litCells = {};
          for (var key2 in this._lights) {
            var light = this._lights[key2];
            emittingCells[key2] = [0, 0, 0];
            add_(emittingCells[key2], light);
          }
          for (var i = 0; i < this._options.passes; i++) {
            this._emitLight(emittingCells, litCells, doneCells);
            if (i + 1 == this._options.passes) {
              continue;
            }
            emittingCells = this._computeEmitters(litCells, doneCells);
          }
          for (var litKey in litCells) {
            var parts = litKey.split(",");
            var x2 = parseInt(parts[0]);
            var y = parseInt(parts[1]);
            lightingCallback(x2, y, litCells[litKey]);
          }
          return this;
        };
        _proto38._emitLight = function _emitLight(emittingCells, litCells, doneCells) {
          for (var key2 in emittingCells) {
            var parts = key2.split(",");
            var x2 = parseInt(parts[0]);
            var y = parseInt(parts[1]);
            this._emitLightFromCell(x2, y, emittingCells[key2], litCells);
            doneCells[key2] = 1;
          }
          return this;
        };
        _proto38._computeEmitters = function _computeEmitters(litCells, doneCells) {
          var result = {};
          for (var key2 in litCells) {
            if (key2 in doneCells) {
              continue;
            }
            var _color = litCells[key2];
            var reflectivity = void 0;
            if (key2 in this._reflectivityCache) {
              reflectivity = this._reflectivityCache[key2];
            } else {
              var parts = key2.split(",");
              var x2 = parseInt(parts[0]);
              var y = parseInt(parts[1]);
              reflectivity = this._reflectivityCallback(x2, y);
              this._reflectivityCache[key2] = reflectivity;
            }
            if (reflectivity == 0) {
              continue;
            }
            var emission = [0, 0, 0];
            var intensity = 0;
            for (var i = 0; i < 3; i++) {
              var part = Math.round(_color[i] * reflectivity);
              emission[i] = part;
              intensity += part;
            }
            if (intensity > this._options.emissionThreshold) {
              result[key2] = emission;
            }
          }
          return result;
        };
        _proto38._emitLightFromCell = function _emitLightFromCell(x2, y, color2, litCells) {
          var key2 = x2 + "," + y;
          var fov;
          if (key2 in this._fovCache) {
            fov = this._fovCache[key2];
          } else {
            fov = this._updateFOV(x2, y);
          }
          for (var fovKey in fov) {
            var formFactor = fov[fovKey];
            var result = void 0;
            if (fovKey in litCells) {
              result = litCells[fovKey];
            } else {
              result = [0, 0, 0];
              litCells[fovKey] = result;
            }
            for (var i = 0; i < 3; i++) {
              result[i] += Math.round(color2[i] * formFactor);
            }
          }
          return this;
        };
        _proto38._updateFOV = function _updateFOV(x2, y) {
          var key1 = x2 + "," + y;
          var cache = {};
          this._fovCache[key1] = cache;
          var range = this._options.range;
          function cb(x3, y2, r, vis) {
            var key2 = x3 + "," + y2;
            var formFactor = vis * (1 - r / range);
            if (formFactor == 0) {
              return;
            }
            cache[key2] = formFactor;
          }
          this._fov.compute(x2, y, range, cb.bind(this));
          return cache;
        };
        return Lighting2;
      }();
      var Util = util;
      var Color = color;
      var Text = text;
      exports2.Color = Color;
      exports2.DEFAULT_HEIGHT = DEFAULT_HEIGHT;
      exports2.DEFAULT_WIDTH = DEFAULT_WIDTH;
      exports2.DIRS = DIRS2;
      exports2.Display = Display;
      exports2.Engine = Engine;
      exports2.EventQueue = EventQueue;
      exports2.FOV = index$3;
      exports2.KEYS = KEYS;
      exports2.Lighting = Lighting;
      exports2.Map = index$2;
      exports2.Noise = index$1;
      exports2.Path = index;
      exports2.RNG = RNG$1;
      exports2.Scheduler = index$4;
      exports2.StringGenerator = StringGenerator;
      exports2.Text = Text;
      exports2.Util = Util;
      Object.defineProperty(exports2, "__esModule", {
        value: true
      });
    });
  }
});

// src/data/abilities.ts
var ABILITIES = {
  // —— 基础（所有轮回者可用）——
  strike: {
    id: "strike",
    name: "\u594B\u529B\u4E00\u51FB",
    kind: "attack",
    range: 1,
    power: 16,
    desc: "\u8FD1\u8EAB\u91CD\u51FB\uFF0C\u9020\u6210\u7269\u7406\u4F24\u5BB3\u3002",
    targeting: "enemy",
    bloodline: "base"
  },
  rifle: {
    id: "rifle",
    name: "\u9AD8\u65AF\u70B9\u5C04",
    kind: "ranged",
    range: 4,
    power: 18,
    desc: "\u8FDC\u7A0B\u7535\u78C1\u5F39\u4E38\uFF0C\u547D\u4E2D\u8FDC\u683C\u654C\u4EBA\u3002",
    targeting: "enemy",
    bloodline: "base"
  },
  guard: {
    id: "guard",
    name: "\u51DD\u795E\u6212\u5907",
    kind: "buff",
    range: 0,
    power: 6,
    desc: "\u8FDB\u5165\u9632\u5FA1\u59FF\u6001\uFF0C\u672C\u56DE\u5408\u51CF\u4F24\u3002",
    targeting: "self",
    bloodline: "base"
  },
  medkit: {
    id: "medkit",
    name: "\u6218\u5730\u533B\u7597",
    kind: "heal",
    range: 1,
    power: 20,
    desc: "\u4E3A\u76F8\u90BB\u5355\u4F4D\uFF08\u542B\u81EA\u8EAB\uFF09\u6062\u590D\u751F\u547D\u3002",
    targeting: "ally",
    bloodline: "base"
  },
  // —— 异形血统：酸液与强韧 ——
  acid: {
    id: "acid",
    name: "\u5F3A\u9178\u55B7\u5410",
    kind: "ranged",
    range: 3,
    power: 22,
    desc: "\u8150\u8680\u6027\u80FD\u91CF\uFF0C\u65E0\u89C6\u90E8\u5206\u62A4\u7532\u3002",
    targeting: "enemy",
    bloodline: "alien"
  },
  // —— 吸血鬼血统：撕咬吸血 ——
  vampire: {
    id: "vampire",
    name: "\u9C9C\u8840\u9965\u6E34",
    kind: "attack",
    range: 1,
    power: 24,
    desc: "\u6495\u54AC\u654C\u4EBA\uFF0C\u9020\u6210\u4F24\u5BB3\u5E76\u56DE\u590D\u81EA\u8EAB\u751F\u547D\u3002",
    targeting: "enemy",
    bloodline: "vampire"
  },
  // —— 恶魔血统：业火范围 ——
  hellfire: {
    id: "hellfire",
    name: "\u4E1A\u706B\u711A\u8EAB",
    kind: "aoe",
    range: 2,
    power: 20,
    desc: "\u5728\u76EE\u6807\u683C\u5F15\u7206\u4E1A\u706B\uFF0C\u707C\u70E7\u5468\u56F4\u4E00\u5708\u654C\u4EBA\u3002",
    targeting: "tile",
    bloodline: "demon"
  },
  // —— 念动力血统：震退 ——
  telekinesis: {
    id: "telekinesis",
    name: "\u5FF5\u529B\u9707\u9000",
    kind: "push",
    range: 3,
    power: 2,
    desc: "\u4EE5\u5FF5\u529B\u5C06\u654C\u4EBA\u63A8\u5F00\uFF0C\u53EF\u649E\u5165\u9677\u9631\u6216\u6DF1\u6E0A\u3002",
    targeting: "enemy",
    bloodline: "telekinesis"
  },
  // —— 神族血统：圣裁 ——
  smite: {
    id: "smite",
    name: "\u5723\u88C1",
    kind: "attack",
    range: 2,
    power: 26,
    desc: "\u964D\u4E0B\u5723\u5149\u88C1\u51B3\uFF0C\u91CD\u521B\u654C\u4EBA\u3002",
    targeting: "enemy",
    bloodline: "elf"
  },
  // —— 内力：斩击与回春 ——
  neigong: {
    id: "neigong",
    name: "\u5185\u529B\u65A9",
    kind: "attack",
    range: 1,
    power: 22,
    desc: "\u4EE5\u6DF1\u539A\u5185\u529B\u5288\u51FA\u5200\u7F61\u3002",
    targeting: "enemy",
    bloodline: "neigong"
  },
  // —— 基因锁爆发技（绝境解锁，伤害 ×1.5）——
  burst: {
    id: "burst",
    name: "\u57FA\u56E0\u9501\xB7\u7206\u53D1",
    kind: "attack",
    range: 1,
    power: 34,
    desc: "\u71C3\u5C3D\u6F5C\u80FD\u7684\u4E00\u51FB\uFF0C\u4F24\u5BB3\u5927\u5E45\u63D0\u5347\u3002",
    targeting: "enemy",
    bloodline: "base",
    geneOnly: true
  }
};

// node_modules/honeycomb-grid/dist/honeycomb-grid.mjs
var l = (r) => Number.isFinite(r) && !Number.isNaN(r);
var p = (r) => typeof r == "object" && r !== null;
var S = (r) => p(r) && l(r.col) && l(r.row);
var Z = (r) => p(r) && l(r.x) && l(r.y);
var H = (r) => Array.isArray(r) && l(r[0]) && l(r[1]);
var P = (r, t) => t + r * (t & 1) >> 1;
var E = ([r, t, e = -r - t]) => ({ q: r, r: t, s: e });
function C({ q: r, r: t, s: e }) {
  const n = l(r), s = l(t), o = l(e);
  if (n && s && o)
    return { q: r, r: t, s: e };
  if (n && s)
    return { q: r, r: t, s: -r - t };
  if (n && o)
    return { q: r, r: -r - e, s: e };
  if (s && o)
    return { q: -t - e, r: t, s: e };
  throw new TypeError(
    `Can't determine three cube coordinates from less than two coordinates. Received: { q: ${r}, r: ${t}, s: ${e} }.`
  );
}
var x = /* @__PURE__ */ ((r) => (r.FLAT = "FLAT", r.POINTY = "POINTY", r))(x || {});
function G(r, t) {
  if (p(r) && r.xRadius > 0 && r.yRadius > 0)
    return r;
  if (p(r) && r.width > 0 && r.height > 0) {
    const { width: e, height: n } = r;
    return t === x.POINTY ? { xRadius: e / Math.sqrt(3), yRadius: n / 2 } : { xRadius: e / 2, yRadius: n / Math.sqrt(3) };
  }
  if (r > 0)
    return { xRadius: r, yRadius: r };
  throw new TypeError(
    `Invalid dimensions: ${JSON.stringify(
      r
    )}. Dimensions must be expressed as an Ellipse ({ xRadius: number, yRadius: number }), a Rectangle ({ width: number, height: number }) or a number.`
  );
}
function tt(r, t) {
  if (Z(r))
    return r;
  if (!t)
    throw new TypeError(
      `Supply a bounding box ({ width: number, height: number }). Received: ${JSON.stringify(t)}`
    );
  if (r === "topLeft")
    return { x: t.width * -0.5, y: t.height * -0.5 };
  throw new TypeError(
    `Invalid origin: ${JSON.stringify(
      r
    )}. Origin must be expressed as a Point ({ x: number, y: number }) or the string 'topLeft'.`
  );
}
var $ = class {
  static get settings() {
    const { dimensions: t, orientation: e, origin: n, offset: s } = this.prototype;
    return { dimensions: t, orientation: e, origin: n, offset: s };
  }
  /**
   * This returns a point relative to the __top left corner__ of the hex with coordinates `[0, 0]`, ignoring any `origin` you may have set.
   *
   * @deprecated This probably doesn't do what you expect. If you want the center coordinates of a hex, use `hex.x` and `hex.y` instead.
   * See https://github.com/flauwekeul/honeycomb/discussions/95#discussioncomment-5158862.
   */
  get center() {
    const { width: t, height: e, x: n, y: s } = this;
    return { x: t / 2 - n, y: e / 2 - s };
  }
  get col() {
    return W(this).col;
  }
  // todo: add to docs that this always returns corners relative to Hex(0, 0)
  get corners() {
    const { orientation: t, width: e, height: n, x: s, y: o } = this;
    return t === x.POINTY ? rt(e, n, s, o) : et(e, n, s, o);
  }
  get dimensions() {
    return T.dimensions;
  }
  get height() {
    const {
      orientation: t,
      dimensions: { yRadius: e }
    } = this;
    return t === x.POINTY ? e * 2 : e * Math.sqrt(3);
  }
  get isFlat() {
    return this.orientation === x.FLAT;
  }
  get isPointy() {
    return this.orientation === x.POINTY;
  }
  get orientation() {
    return T.orientation;
  }
  get origin() {
    return T.origin;
  }
  get offset() {
    return T.offset;
  }
  get row() {
    return W(this).row;
  }
  get width() {
    const {
      orientation: t,
      dimensions: { xRadius: e }
    } = this;
    return t === x.POINTY ? e * Math.sqrt(3) : e * 2;
  }
  get x() {
    return J(this).x;
  }
  get y() {
    return J(this).y;
  }
  get s() {
    return -this.q - this.r;
  }
  q;
  r;
  constructor(t = [0, 0]) {
    const { q: e, r: n } = N(this, t);
    this.q = e, this.r = n;
  }
  clone(t = this) {
    return new this.constructor(t);
  }
  equals(t) {
    return st(this, S(t) ? U(this, t) : t);
  }
  toString() {
    return `${this.constructor.name}(${this.q},${this.r})`;
  }
  translate(t) {
    return ut(this, t);
  }
};
var T = {
  dimensions: { xRadius: 1, yRadius: 1 },
  orientation: x.POINTY,
  origin: { x: 0, y: 0 },
  offset: -1
};
var rt = (r, t, e, n) => [
  { x: e + r * 0.5, y: n - t * 0.25 },
  { x: e + r * 0.5, y: n + t * 0.25 },
  { x: e, y: n + t * 0.5 },
  { x: e - r * 0.5, y: n + t * 0.25 },
  { x: e - r * 0.5, y: n - t * 0.25 },
  { x: e, y: n - t * 0.5 }
];
var et = (r, t, e, n) => [
  { x: e + r * 0.25, y: n - t * 0.5 },
  { x: e + r * 0.5, y: n },
  { x: e + r * 0.25, y: n + t * 0.5 },
  { x: e - r * 0.25, y: n + t * 0.5 },
  { x: e - r * 0.5, y: n },
  { x: e - r * 0.25, y: n - t * 0.5 }
];
function nt(r) {
  const { dimensions: t, orientation: e, origin: n, offset: s } = { ...T, ...r };
  return class extends $ {
    get dimensions() {
      return G(t, e);
    }
    get orientation() {
      return e;
    }
    get origin() {
      return tt(n, this);
    }
    get offset() {
      return s;
    }
  };
}
function st(r, t) {
  if (S(r) && S(t))
    return r.col === t.col && r.row === t.row;
  if (Object.hasOwn(r, "col") || Object.hasOwn(t, "col"))
    throw new Error(
      `Can't compare coordinates where one are offset coordinates. Either pass two offset coordinates or two axial/cube coordinates. Received: ${JSON.stringify(
        r
      )} and ${JSON.stringify(t)}`
    );
  const e = H(r) ? E(r) : r, n = H(t) ? E(t) : t;
  return e.q === n.q && e.r === n.r;
}
var ot = (r, t, e) => ({
  col: r + P(e, t),
  row: t
});
var it = (r, t, e) => ({
  col: r,
  row: t + P(e, r)
});
var W = ({ q: r, r: t, offset: e, isPointy: n }) => n ? ot(r, t, e) : it(r, t, e);
var J = ({ orientation: r, dimensions: { xRadius: t, yRadius: e }, origin: { x: n, y: s }, q: o, r: i }) => r === x.POINTY ? {
  x: t * Math.sqrt(3) * (o + i / 2) - n,
  y: e * 3 / 2 * i - s
} : {
  x: t * 3 / 2 * o - n,
  y: e * Math.sqrt(3) * (i + o / 2) - s
};
var z = (r, t, e) => {
  const n = r - P(e, t), s = t, o = -n - s;
  return { q: n, r: s, s: o };
};
var j = (r, t, e) => {
  const n = r, s = t - P(e, r), o = -n - s;
  return { q: n, r: s, s: o };
};
var U = ({ offset: r, orientation: t }, { col: e, row: n }) => t === x.POINTY ? z(e, n, r) : j(e, n, r);
function N(r, t) {
  return H(t) ? E(t) : S(t) ? U(r, t) : C(t);
}
function ut(r, t) {
  const { q: e, r: n, s } = C(r), { q: o, r: i, s: c } = C(t), u = { q: e + o, r: n + i, s: s + c };
  return r instanceof $ ? r.clone(u) : u;
}
var a = /* @__PURE__ */ ((r) => (r[r.N = 0] = "N", r[r.NE = 1] = "NE", r[r.E = 2] = "E", r[r.SE = 3] = "SE", r[r.S = 4] = "S", r[r.SW = 5] = "SW", r[r.W = 6] = "W", r[r.NW = 7] = "NW", r))(a || {});
var yt = {
  AA: {
    swapWidthHeight: false,
    direction: a.E
  },
  AB: {
    swapWidthHeight: true,
    direction: a.N
  },
  BA: {
    swapWidthHeight: true,
    direction: a.S
  },
  BB: {
    swapWidthHeight: false,
    direction: a.W
  }
};

// src/game/hex.ts
var HEX_SIZE = 38;
var BOARD_W = 7;
var BOARD_H = 6;
var Hex = nt({
  orientation: x.POINTY,
  dimensions: HEX_SIZE,
  origin: { x: 0, y: 0 }
});
function axialToOffset(q, r) {
  const col = q + (r - (r & 1)) / 2;
  return { col, row: r };
}
function axialToDoubled(q, r) {
  return { x: 2 * q + r, y: r };
}
function doubledToAxial(x2, y) {
  return { q: (x2 - y) / 2, r: y };
}
function inBoard(q, r) {
  const { col, row } = axialToOffset(q, r);
  return col >= 0 && col < BOARD_W && row >= 0 && row < BOARD_H;
}
function key(q, r) {
  return `${q},${r}`;
}
var DIRS = [
  [1, 0],
  [1, -1],
  [0, -1],
  [-1, 0],
  [-1, 1],
  [0, 1]
];
function neighbors(q, r) {
  return DIRS.map(([dq, dr]) => ({ q: q + dq, r: r + dr })).filter((c) => inBoard(c.q, c.r));
}
function distance(a2, b) {
  const aq = a2.q;
  const ar = a2.r;
  const as = -aq - ar;
  const bq = b.q;
  const br = b.r;
  const bs = -bq - br;
  return (Math.abs(aq - bq) + Math.abs(ar - br) + Math.abs(as - bs)) / 2;
}
function reachable(start, moveRange, occupied) {
  const result = [];
  const seen = /* @__PURE__ */ new Set([key(start.q, start.r)]);
  let frontier = [start];
  for (let step = 0; step < moveRange; step++) {
    const next = [];
    for (const cur of frontier) {
      for (const nb of neighbors(cur.q, cur.r)) {
        const k = key(nb.q, nb.r);
        if (seen.has(k)) continue;
        seen.add(k);
        if (occupied.has(k)) continue;
        result.push(nb);
        next.push(nb);
      }
    }
    frontier = next;
  }
  return result;
}

// src/game/goap.ts
var import_rot_js = __toESM(require_rot(), 1);
function playerUnits(G3) {
  return G3.units.filter((u) => u.hp > 0 && (u.faction === "player" || u.faction === "ally"));
}
function enemyUnits(G3) {
  return G3.units.filter((u) => u.hp > 0 && u.faction === "enemy");
}
function occupiedSet(G3, exceptId) {
  const s = /* @__PURE__ */ new Set();
  for (const u of G3.units) if (u.hp > 0 && u.id !== exceptId) s.add(key(u.q, u.r));
  return s;
}
function cellAt(G3, q, r) {
  return G3.cells.find((c) => c.q === q && c.r === r);
}
function wsKey(ws) {
  return Object.keys(ws).sort().map((k) => `${k}=${ws[k]}`).join("|");
}
function plan(start, actions, goal, maxDepth = 5) {
  if (goal(start)) return [];
  const open = [{ ws: start, cost: 0, path: [] }];
  const best = /* @__PURE__ */ new Map();
  best.set(wsKey(start), 0);
  let guard = 0;
  while (open.length && guard++ < 4e3) {
    let bi = 0;
    for (let i = 1; i < open.length; i++) if (open[i].cost < open[bi].cost) bi = i;
    const cur = open.splice(bi, 1)[0];
    if (cur.path.length >= maxDepth) continue;
    for (const a2 of actions) {
      if (!a2.pre(cur.ws)) continue;
      const nws = { ...cur.ws, ...a2.eff(cur.ws) };
      const nk = wsKey(nws);
      const ng = cur.cost + a2.cost;
      if ((best.get(nk) ?? Infinity) > ng) {
        if (goal(nws)) return [...cur.path, a2];
        best.set(nk, ng);
        open.push({ ws: nws, cost: ng, path: [...cur.path, a2] });
      }
    }
  }
  return null;
}
function chooseAction(start, actions, goals) {
  let best = null;
  for (const g of goals) {
    const p2 = plan(start, actions, g);
    if (!p2 || p2.length === 0) continue;
    const total = p2.reduce((s, a2) => s + a2.cost, 0);
    if (!best || total < best.cost) best = { action: p2[0], cost: total };
  }
  return best?.action ?? null;
}
function pathToward(G3, from, goal, steps, avoidHazards = true, goalPassable = true) {
  const startD = axialToDoubled(from.q, from.r);
  const goalD = axialToDoubled(goal.q, goal.r);
  const occupied = occupiedSet(G3, from.id);
  const passable = (x2, y) => {
    const ax = doubledToAxial(x2, y);
    if (!Number.isInteger(ax.q)) return false;
    if (!inBoard(ax.q, ax.r)) return false;
    const k = key(ax.q, ax.r);
    if (goalPassable && k === key(goal.q, goal.r)) return true;
    if (occupied.has(k)) return false;
    const cell = cellAt(G3, ax.q, ax.r);
    if (avoidHazards && (cell?.hazard === "fire" || cell?.hazard === "acid")) return false;
    return true;
  };
  const dijkstra = new import_rot_js.Path.Dijkstra(goalD.x, goalD.y, passable, { topology: 6 });
  const raw = [];
  dijkstra.compute(startD.x, startD.y, (x2, y) => {
    raw.push([x2, y]);
  });
  return raw.map(([x2, y]) => doubledToAxial(x2, y)).filter((c) => !(c.q === from.q && c.r === from.r) && !(c.q === goal.q && c.r === goal.r)).slice(0, steps);
}
function advanceTo(G3, u, target, range) {
  if (distance(u, target) <= range) return { q: u.q, r: u.r };
  const occupied = occupiedSet(G3, u.id);
  const raw = pathToward(G3, u, target, u.move, true, true);
  let dest = { q: u.q, r: u.r };
  for (const c of raw) {
    if (occupied.has(key(c.q, c.r))) continue;
    dest = c;
    if (distance(c, target) <= range) break;
  }
  return dest;
}
function retreatCell(G3, u, foes) {
  const occupied = occupiedSet(G3, u.id);
  const opts = [{ q: u.q, r: u.r }, ...reachable(u, u.move, occupied)];
  let best = { q: u.q, r: u.r };
  let bestScore = -Infinity;
  for (const c of opts) {
    const cell = cellAt(G3, c.q, c.r);
    if (cell?.hazard === "fire" || cell?.hazard === "acid") continue;
    const dmin = foes.length ? Math.min(...foes.map((e) => distance(c, e))) : 99;
    if (dmin > bestScore) {
      bestScore = dmin;
      best = c;
    }
  }
  return best;
}
function pickOffensive(u, from, target) {
  for (const id of u.abilities) {
    const a2 = ABILITIES[id];
    if (a2 && (a2.kind === "attack" || a2.kind === "ranged" || a2.kind === "aoe") && distance(from, target) <= a2.range) {
      return a2;
    }
  }
  return void 0;
}
function classifyRole(u) {
  const sig = ((u.traits ?? []).join(",") + " " + (u.archetype ?? "") + " " + (u.bloodline ?? "")).toLowerCase();
  if (u.abilities.includes("medkit") && /医生|治疗|heal|医/i.test(sig)) return "healer";
  if (/精灵|远程|风之箭|sniper|弓|rifle/i.test(sig) || u.bloodline === "elf") return "ranged";
  if (/刺杀|恶魔|assassin|刺客|高敏|念动/i.test(sig) || u.bloodline === "demon" || u.bloodline === "telekinesis")
    return "assassin";
  if (/战术|零情绪|理性|tactician|冷静/i.test(sig)) return "tactician";
  return "bruiser";
}
function enemyEngage(G3, e, focus) {
  const path = pathToward(G3, e, focus, e.move, true, true);
  const dest = path.length ? path[path.length - 1] : { q: e.q, r: e.r };
  const off = e.abilities.map((id) => ABILITIES[id]).filter((a2) => a2 && (a2.kind === "attack" || a2.kind === "ranged" || a2.kind === "aoe"));
  const bestRange = off.length ? Math.max(...off.map((a2) => a2.range)) : 1;
  const dd = distance(dest, focus);
  let abilityId;
  if (dd <= bestRange) {
    const usable = off.filter((a2) => a2.range >= dd);
    const better = usable.find((a2) => a2.id !== "strike");
    abilityId = (better ?? usable[0])?.id;
  }
  const attacks = dd <= bestRange;
  return {
    path,
    attackTarget: attacks ? focus.id : void 0,
    abilityId: attacks ? abilityId : void 0,
    targetCoord: attacks ? { q: focus.q, r: focus.r } : void 0
  };
}
function enemyRetreat(G3, e) {
  const dest = retreatCell(G3, e, playerUnits(G3));
  const path = dest.q === e.q && dest.r === e.r ? [] : [dest];
  return { path };
}
function decideEnemy(G3, e) {
  const targets = playerUnits(G3);
  if (targets.length === 0) return { path: [] };
  let focus = targets[0];
  let fScore = Infinity;
  for (const t of targets) {
    const s = distance(e, t) - t.hp / t.maxHp * 3;
    if (s < fScore) {
      fScore = s;
      focus = t;
    }
  }
  const off = e.abilities.map((id) => ABILITIES[id]).filter((a2) => a2 && (a2.kind === "attack" || a2.kind === "ranged" || a2.kind === "aoe"));
  const bestRange = off.length ? Math.max(...off.map((a2) => a2.range)) : 1;
  const dist = distance(e, focus);
  const start = {
    targetHp: focus.hp,
    dist,
    bestRange,
    inRange: dist <= bestRange,
    selfLow: e.hp < e.maxHp * 0.25,
    threatened: playerUnits(G3).some((p2) => distance(e, p2) <= 1)
  };
  const engage = {
    name: "engage",
    cost: 1,
    pre: (ws) => !(ws.selfLow && ws.threatened),
    eff: (ws) => ({ ...ws, targetHp: Math.max(0, ws.targetHp - 30), inRange: true }),
    exec: () => enemyEngage(G3, e, focus)
  };
  const retreat = {
    name: "retreat",
    cost: 1,
    pre: (ws) => !!ws.selfLow && !!ws.threatened,
    eff: (ws) => ({ ...ws, selfLow: false, threatened: false }),
    exec: () => enemyRetreat(G3, e)
  };
  const gKill = (ws) => ws.targetHp <= 0;
  const gFlee = (ws) => !ws.threatened && !ws.selfLow;
  const action = chooseAction(start, [engage, retreat], [gKill, gFlee]);
  return action ? action.exec(G3, e) : { path: [] };
}
function allyStrike(G3, u, role) {
  const enemies = enemyUnits(G3);
  if (enemies.length === 0) return {};
  let target = enemies[0];
  let bScore = Infinity;
  for (const e of enemies) {
    const s = role === "tactician" || role === "assassin" || role === "ranged" ? distance(u, e) - e.hp / e.maxHp * 3 : distance(u, e);
    if (s < bScore) {
      bScore = s;
      target = e;
    }
  }
  const off = u.abilities.map((id) => ABILITIES[id]).filter((a2) => a2 && (a2.kind === "attack" || a2.kind === "ranged" || a2.kind === "aoe"));
  const range = off.length ? Math.max(...off.map((a2) => a2.range)) : 1;
  const dest = distance(u, target) <= range ? { q: u.q, r: u.r } : advanceTo(G3, u, target, range);
  const ab = pickOffensive(u, dest, target);
  if (ab) return { moveTo: dest, abilityId: ab.id, target: { q: target.q, r: target.r } };
  if (distance(dest, target) <= 1) return { moveTo: dest, abilityId: "strike", target: { q: target.q, r: target.r } };
  return { moveTo: dest };
}
function allyHeal(G3, u, hurt) {
  const med = ABILITIES["medkit"];
  if (distance(u, hurt) <= med.range) return { abilityId: "medkit", target: { q: hurt.q, r: hurt.r } };
  const dest = advanceTo(G3, u, hurt, med.range);
  return { moveTo: dest, abilityId: "medkit", target: { q: hurt.q, r: hurt.r } };
}
function allyRetreat(G3, u) {
  return { moveTo: retreatCell(G3, u, enemyUnits(G3)) };
}
function decideAlly(G3, u) {
  if (u.hp <= 0) return {};
  const enemies = enemyUnits(G3);
  const allies = playerUnits(G3);
  const role = classifyRole(u);
  const off = u.abilities.map((id) => ABILITIES[id]).filter((a2) => a2 && (a2.kind === "attack" || a2.kind === "ranged" || a2.kind === "aoe"));
  const bestRange = off.length ? Math.max(...off.map((a2) => a2.range)) : 1;
  const wounded = allies.filter((a2) => a2.id !== u.id && a2.hp < a2.maxHp * 0.7).sort((a2, b) => a2.hp - b.hp);
  const hurt = wounded[0];
  const ratio = u.hp / u.maxHp;
  const distToEnemy = enemies.length ? Math.min(...enemies.map((e) => distance(u, e))) : 99;
  const start = {
    selfLow: ratio < 0.3,
    distToEnemy,
    bestRange,
    enemyInRange: distToEnemy <= bestRange,
    allyHurt: !!hurt,
    enemyCount: enemies.length,
    enemyHp: enemies.length ? Math.min(...enemies.map((e) => e.hp)) : 0
  };
  const c = {
    strike: role === "healer" ? 4 : role === "tactician" || role === "bruiser" ? 1 : 1.2,
    advance: 1,
    heal: role === "healer" ? 0.5 : 6,
    retreat: role === "assassin" ? 6 : 0.8,
    guard: 3
  };
  const aAttack = {
    name: "attack",
    cost: c.strike,
    pre: (ws) => ws.enemyCount > 0 && ws.enemyInRange,
    eff: (ws) => {
      let eh = ws.enemyHp - 40;
      let ec = ws.enemyCount;
      if (eh <= 0) {
        ec = ec - 1;
        eh = 50;
      }
      return { ...ws, enemyHp: eh, enemyCount: ec };
    },
    exec: () => allyStrike(G3, u, role)
  };
  const aAdvance = {
    name: "advance",
    cost: c.advance,
    pre: (ws) => ws.enemyCount > 0 && !ws.enemyInRange,
    eff: (ws) => {
      const d = Math.max(0, ws.distToEnemy - u.move);
      return { ...ws, distToEnemy: d, enemyInRange: d <= ws.bestRange };
    },
    exec: () => allyStrike(G3, u, role)
  };
  const aHeal = {
    name: "heal",
    cost: c.heal,
    pre: (ws) => ws.allyHurt,
    eff: (ws) => ({ ...ws, allyHurt: false }),
    exec: () => hurt ? allyHeal(G3, u, hurt) : {}
  };
  const aRetreat = {
    name: "retreat",
    cost: c.retreat,
    pre: (ws) => ws.selfLow,
    eff: (ws) => ({
      ...ws,
      selfLow: false,
      distToEnemy: ws.distToEnemy + u.move
    }),
    exec: () => allyRetreat(G3, u)
  };
  const aGuard = {
    name: "guard",
    cost: c.guard,
    pre: (ws) => !ws.enemyInRange && u.abilities.includes("guard"),
    eff: (ws) => ({ ...ws }),
    exec: () => ({ abilityId: "guard", target: { q: u.q, r: u.r } })
  };
  const gKill = (ws) => ws.enemyCount <= 0;
  const gSurvive = (ws) => !ws.selfLow;
  const gHeal = (ws) => !ws.allyHurt;
  const action = chooseAction(start, [aAttack, aAdvance, aHeal, aRetreat, aGuard], [gKill, gSurvive, gHeal]);
  return action ? action.exec(G3, u) : {};
}

// tools/goap.smoke.ts
function mk(partial) {
  return {
    name: partial.id,
    hp: 100,
    maxHp: 100,
    atk: 10,
    def: 5,
    move: 3,
    abilities: ["strike", "rifle", "guard", "medkit"],
    emotion: "combat",
    ...partial
  };
}
var cells = [];
for (let row = 0; row < 6; row++) {
  for (let col = 0; col < 7; col++) {
    const q = col - (row - (row & 1)) / 2;
    cells.push({ q, r: row });
  }
}
var player = mk({ id: "player", faction: "player", q: 0, r: 5, bloodline: "neigong" });
var healer = mk({
  id: "ally_doc",
  faction: "ally",
  q: 0,
  r: 4,
  traits: ["\u533B\u751F", "\u6CBB\u7597"],
  archetype: "\u6218\u5730\u533B\u751F",
  bloodline: "neigong"
});
var bruiser = mk({ id: "ally_b", faction: "ally", q: 1, r: 5, hp: 20, maxHp: 100, bloodline: "vampire" });
var enemy = mk({ id: "e1", faction: "enemy", q: 5, r: 0, hp: 120, atk: 18, def: 8, move: 2, abilities: ["strike"] });
var G2 = {
  cells,
  units: [player, healer, bruiser, enemy],
  turn: 1,
  phase: "plan",
  log: [],
  over: false,
  kind: "\u526F\u672C",
  autoAlly: true,
  width: 7,
  height: 6
};
console.log("classifyRole(healer) =", classifyRole(healer));
console.log("enemy intent      =", JSON.stringify(decideEnemy(G2, enemy)));
console.log("healer plan       =", JSON.stringify(decideAlly(G2, healer)));
console.log("low-hp bruiser    =", JSON.stringify(decideAlly(G2, bruiser)));
var lowEnemy = mk({ id: "e2", faction: "enemy", q: 1, r: 4, hp: 10, atk: 5, def: 2, move: 2, abilities: ["strike"] });
var G22 = { ...G2, units: [player, healer, lowEnemy] };
console.log("low enemy intent  =", JSON.stringify(decideEnemy(G22, lowEnemy)));
console.log("OK: GOAP \u51B3\u7B56\u6267\u884C\u65E0\u5F02\u5E38");
